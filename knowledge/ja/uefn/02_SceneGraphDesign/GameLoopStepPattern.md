# ゲームループの Step 方式（直下の子 entity で段階を組む）

> 要約: ゲームの段階を足したり入れ替えたりするたびにVerseを直すのがつらい、という人向けに、子entityで段階を組むStep方式を紹介します。
> 対象: UEFN v43.00

GameModeのような1つのクラスに全段階を書くと、段階の追加や入れ替えのたびにVerseを直すことになります。同じレベルに、独立したゲームを並べることもできません。クリア・失敗・離脱・セッション終了と、終わり方ごとに後片付けを書くと漏れも出ます。

そこで、ゲームループのcomponentを親entityに付けて、直下の子entityに段階（Step）・失敗条件・入口・HUD・付与・スポナーを1つずつ付けます。進行は`race`で、本体・失敗・離脱のどれかが先に終わるまで待って、後片付けは`defer`にまとめます。

## 組み立て方

### 1. 全体の構成
```
GameLoop (loop_component)
├─ Entrance  (entrance_component)     → join_event を SendUp
├─ Hud       (hud_component)          ← started/ended/text イベントを受ける
├─ Step_10   (wait_step_component, Order=10)
├─ Step_20   (defeat_step_component, Order=20)
├─ Step_30   (result_step_component, Order=30)
├─ Fail      (fail_on_eliminated_component)
└─ Grant     (grant_item_component)
```

`loop_component`・`entrance_component`・`wait_step_component`などの型名は、この形の例として書いた自作のもので、公式の型ではありません。

段階を足したり入れ替えたりしたい場合は、子entityを足して`Order`を変えるだけです。同じレベルに、独立したループを並べて置くこともできます。

### 2. Order付きの子entityを順に実行する
```verse
# step_base_component は `Order` を持つ自作の基底 component
FindNextStep(After:?int)<transacts>:?step_base_component =
    var Best:?step_base_component = false
    for:
        Child : Entity.GetEntities()
        Step := Child.GetComponent[step_base_component]
        not Step.Order <= After?
        not Best?.Order <= Step.Order
    do:
        set Best = option{Step}
    Best
```

直下の子を一通り見て、前回より大きい`Order`の中でいちばん小さいものを次の段階にします。`for`の条件に並べた`not`は、`After`や`Best`がまだ空のときも通ります。中身を取り出す`?`が失敗し、比較ごと失敗するためです。`?int`のfalseは「最初から」という意味で使います。

### 3. raceとdeferで終わり方をまとめる
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

game_started_event<public> := class(scene_event):
    Agent<public>:agent

game_ended_event<public> := class(scene_event){}

# 失敗条件（自作の interface）。失敗するまで戻らない（4 を参照）
fail_condition<public> := interface:
    AwaitFail<public>(Loop:game_loop_component)<suspends>:void

game_loop_component<public> := class<final_super>(component):
    var Challenger:?agent = false
    JoinEvent:event(agent) = event(agent){}

    FindFail()<transacts><decides>:fail_condition =
        var Found:?fail_condition = false
        for (C : Entity.GetComponents(), F := fail_condition[C]):
            set Found = option{F}
        Found?

    ShowText(Text:string):void = {}

    RunSteps()<suspends>:void =
        Sleep(1.0)   # 段階を順に実行する（2 の FindNextStep）

    AwaitChallengerLeft(A:agent)<suspends>:void =
        Sleep(Inf)

    # 1 人ずつ処理する（5）
    OnSimulate<override>()<suspends>:void =
        loop:
            A := JoinEvent.Await()
            RunGame(A)

    # 呼ぶ側: 入口（Entrance）から呼ぶ
    RequestJoin<public>(A:agent):void =
        if (not Challenger?):
            set Challenger = option{A}
            JoinEvent.Signal(A)

    RunGame(Agent:agent)<suspends>:void =
        Entity.SendDown(game_started_event{Agent := Agent})
        defer:
            ShowText("")
            Entity.SendDown(game_ended_event{})
            set Challenger = false
        AwaitGameEnd(Agent)

    # race は defer と別の関数に置く
    AwaitGameEnd(Agent:agent)<suspends>:void =
        race:
            RunGameBody()
            AwaitChallengerLeft(Agent)

    RunGameBody()<suspends>:void =
        if (Fail := FindFail[]):
            # race の結果（失敗したか）を受け取って表示を分ける
            Failed := race:
                block:
                    RunSteps()
                    false
                block:
                    Fail.AwaitFail(Self)
                    true
            if (Failed?):
                ShowText("failed")
            else:
                ShowText("clear")
        else:
            RunSteps()
```
（型チェック済み・v44.10）

クリア、失敗、離脱のどれで抜けても、`defer`で表示の消去と終了の通知が実行されます。挑戦者の枠もここで空きます。`race`を`RunGame`に直接書くと、Verse VMを使わないセッションでは、componentが外されたときに`defer`が実行されません（[deferによる後片付けの一元化](../01_VerseLanguage/DeferCleanup.md)の4）。

### 4. 失敗条件は「戻ったら失敗」のsuspendsメソッド
`AwaitFail(Loop)<suspends>`は、失敗するまで戻らない決まりです。キャラクターやプレイスペースといった前提が取れない場合は、`Sleep(Inf)`で「永遠に失敗しない」状態にして、raceの相手の処理が先に終わるようにします。

失敗条件がない場合は、race自体を省きます。

### 5. 挑戦者は1人ずつにする
`OnReceive`で`not Challenger?`を確認して`JoinEvent.Signal(Agent)`します。`OnSimulate`の`loop: A := JoinEvent.Await(); RunGame(A)`で、順番に処理する形です（[componentのライフサイクル](ComponentLifecycle.md)）。

### 6. 段階をまたぐ状態はループが持つ
`var<private> ClearSeconds<public>:float`のように「読み取りは公開、書き込みは非公開」で持ち、書き込むときは`SetClearSeconds`を通します。段階の側は、`RunStep(Loop)`で受け取ったLoopの表示関数などを使います。

### 7. 参照を持てない相手とはタグで連携する
エディタ参照を持てないNPCの振る舞いなどは、段階componentが`OnBeginSimulation`で自分のentityにタグを付けます。NPC側はタグで段階を探して通知し、段階が実行中でなければ無視します（[タグとinterfaceキャストで相手を探す](TagAndInterfaceDiscovery.md)）。

### 8. イベントの向き
子（入口）から親（ループ）へはSendUp、親から子孫（HUD・付与・スポナー）へはSendDownです。送り手は受け手を参照しません。

## やりがちな失敗
終了処理を各段階の末尾に書くと、失敗や離脱で抜けたときに飛ばされます。また、前提が取れないときにすぐreturnする`suspends`の失敗条件は、raceで即「失敗」扱いになってしまいます。

## 関連
- [entityのツリーで作るステートマシン](GameSequenceNodeTree.md)
- [非同期処理の防御パターン](ConcurrencyGuards.md)
- [タグとinterfaceキャストで相手を探す](TagAndInterfaceDiscovery.md)
