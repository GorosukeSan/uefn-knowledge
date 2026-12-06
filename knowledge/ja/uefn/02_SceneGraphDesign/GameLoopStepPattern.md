# ゲームループの Step 方式（直下の子 entity で段階を組む）

> 要約: ゲームループ component を親 entity に付け、直下の子 entity に「段階（Step）・失敗条件・入口・HUD・付与・スポナー」を 1 つずつ付けて組む。進行は `race` で「本体 vs 失敗 vs 離脱」を競わせ、`defer` で後片付けを一元化する。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

## 問題 / 背景
- GameMode 的な 1 クラスに全段階を書くと、段階の追加・入れ替えに Verse 改修が要り、同じレベルに独立したゲームを並べられない。
- 終了経路（クリア・失敗・離脱・セッション終了）ごとに後片付けを書くと漏れる。

## 解決策

### 1. 構成
以下の `loop_component`・`entrance_component`・`wait_step_component` などの型名は、このパターンの例として書いた自作のもので、公式の型ではない。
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
段階の追加・入れ替えは子 entity を足して `Order` を変えるだけ。同じレベルに独立したループを並置できる。

### 2. Order 付き子 entity を線形探索で順に実行
```verse
# 断片（step_base_component は `Order` を持つ自作の基底 component）
FindNextStep(After:?int)<transacts>:?step_base_component =
    var Best:?step_base_component = false
    for (Child : Entity.GetEntities(), Step := Child.GetComponent[step_base_component]):
        if (Prev := After?, Step.Order <= Prev):
        else if (Cur := Best?, Cur.Order <= Step.Order):
        else:
            set Best = option{Step}
    Best
```
`?int` の false を「最初から」として使う。

### 3. race / defer で終了を一元化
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
        race:
            RunGameBody()
            AwaitChallengerLeft(Agent)

    RunGameBody()<suspends>:void =
        if (Fail := FindFail[]):
            # race の結果（失敗したか）を受け取って表示を分ける
            Failed := race:
                block{ RunSteps(); false }
                block{ Fail.AwaitFail(Self); true }
            if (Failed?):
                ShowText("failed")
            else:
                ShowText("clear")
        else:
            RunSteps()
```
（型チェック済み・v44.00）

### 4. 失敗条件は「戻ったら失敗」の suspends メソッド
`AwaitFail(Loop)<suspends>` は失敗するまで戻らない契約。前提（キャラクター・プレイスペース）が取れない場合は `Sleep(Inf)`＝「永遠に失敗しない」を返して race の相手を勝たせる。失敗条件が無ければ race 自体を省略。

### 5. 1 人ずつの挑戦者ロック
OnReceive で `not Challenger?` を確認して `JoinEvent.Signal(Agent)`、OnSimulate の `loop: A := JoinEvent.Await(); RunGame(A)` で逐次処理（[ComponentLifecycle](ComponentLifecycle.md)）。

### 6. 段階間の状態はループが持ち、段階は引数の Loop 経由で読み書き
`var<private> ClearSeconds<public>:float` のように「読み取り公開・書き込み非公開」で持ち、書き込みは `SetClearSeconds` 経由。段階は `RunStep(Loop)` の Loop の表示関数などを使う。

### 7. 外部（NPC など参照を持てない側）との連携はタグで
エディター参照を持てない NPC の振る舞いなどは、段階 component が OnBeginSimulation で自 entity にタグを付け、NPC 側がタグで段階を探して通知する。段階が非実行中なら無視（[TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)）。

### 8. イベントの方向
子（入口）→ 親（ループ）は SendUp、親 → 子孫（HUD・付与・スポナー）は SendDown。送り手は受け手を参照しない。

## アンチパターン
- 終了処理を各段階の末尾に書く（失敗・離脱経路で飛ばされる）。
- 前提が取れないときに即 return する suspends 失敗条件（race で即「失敗」扱いになる）。

## 関連
- [GameSequenceNodeTree](GameSequenceNodeTree.md)
- [ConcurrencyGuards](ConcurrencyGuards.md)
- [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)
