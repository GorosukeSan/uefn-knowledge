# 初期化で取ってよいもの・再構築で古くなる参照・定期的な確認

> 要約: 初期化で他のentityを探したら見つからずエラーも出ずに止まる、Pushのあとに参照が消えてNULLエラーになる、という困りごとの対処をまとめます。
> 対象: UEFN v43.12

componentの`OnBeginSimulation`は、兄弟や他のentityの準備を待ちません（[componentのライフサイクル](ComponentLifecycle.md)の3）。そのため、初期化のときに他のentityを探して失敗し、エラーも出ずに止まるcomponentが出ます。

また、セッションの間ずっと残るストアやモジュール変数がcomponentやwidgetを持ち続けると困ることがあります。Pushやラウンド再開でsimulationが作り直されると、消えた参照を使ってNULLのエラーになります。参加や退出の取りこぼしも、全部は防ぎきれません。

## 対処のしかた

### 1. 初期化で取ってよいのは自分のentityと子孫だけ
`OnBeginSimulation`や`OnSimulate`で情報を取ってよいのは、自分のentityと子孫からだけです。Find系、親、Playspaceは、ラウンド開始のイベントまで待ちましょう。

デバイスの関数を呼び始めるのは、ラウンド開始からです。ゲームが始まった直後の`OnBeginSimulation`や`OnSimulate`の先頭では、デバイスの準備が終わっていません。`OnSimulate`で`SubscribeRoundStarted`をサブスクライブして、渡した関数の中で呼んでください。イベントのサブスクライブだけなら、`OnSimulate`の先頭で構いません（[Verseからクリエイティブデバイスを参照する方法と配置の管理](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)の0）。

他のentityから取ったものは「取得済みか」をoptionで持って、使う前に確認します。まだの場合は取り直すか、ログを残してあげてください。

これをレビューの点検項目にして、当てはまるcomponentはラウンド開始待ちへ移しましょう。待ち方の一般的な形は、[componentのライフサイクル](ComponentLifecycle.md)の4を見てください。

### 2. 待ちながら失敗を一覧に残す共通の部品
依存先のcomponentが見つかるまで待ちながら、その間ログを出す関数（たとえば自作の`AwaitWorldComponent`）を共通の場所に置きます。失敗を一覧に残す関数（自作の`ReportInitFailure`など）と、MCPから一覧を読むツールも付けておきます。

こうするとエラーも出ずに止まるのを防げて、通しテストでは「0件」を判定の基準にできます。

### 3. 登録は「自分の終了時に自分の分だけ」外す
セッションの間ずっと残るストアやモジュール変数がcomponentやwidgetを持っていると、作り直しのあとに消えた参照を使ってしまいます。他のentityのcomponentは、ラウンドごとに取り直してください。

注意したいのは、「再構築時に破棄するhelper」のような共通の対策で一括修正すると、副作用が出る場合があることです。受け口への登録が、登録した直後に捨てられて、イベントが全部届かなくなってしまいます。

外し方は「自分のsimulation終了時に自分の登録だけを外し、新しいものが開始時に上書きする」にしてください。

### 4. spawnしたタスクはownerが消えても動く
実行時エラーでよくある原因は、spawnした非同期処理が、componentやentityが破棄された後も触り続けることです。時間で消える演出の縮小、対象の追跡、デバッグ表示の再描画ループなどが当てはまります。

対策は3つです。

1. 待ちのあとや毎フレームの処理の前に、`IsInScene`を確認します。
2. アイテムが外れたあともspawnした処理がcomponentの一覧を触るなら、`OnEndSimulation`で終了フラグを立てます。そして処理を、終了待ちの関数（自作の`AwaitSimulationEnd`など）と`race`します。
3. ループは`OnSimulate`で回します。`OnBeginSimulation`からspawnしたループは、componentが終了しても動いて "not valid (pending kill)" になります。

中断される`suspends`は引数に渡せないので、小さなラッパー関数を書きます。シーンを出入りするentityは、「終了済み」のフラグを開始のときにリセットしてください。

### 5. 定期的な確認（ウォッチドッグ）で自分から直す
「起きない」ようにするだけでなく、「起きたときに自分で直す」仕組みも入れておきましょう。ラウンド中は2秒ごとに「あるべき状態」と比べます。

直す対象は、島にいるのに未登録、登録があるのに不在、HUDが出ていない、退出者の`[player]` mapの掃除などです。キャラクターが初めて現れたときに、入力の対応付けを付け直す処理もここに入ります。

直した内容はログに残すと、元の取りこぼしを探す手がかりになります。この確認はラウンドの世代番号（serial）で止めます。もう一度Addすると入力が乱れそうな処理は、周期で回さず、キャラクターが現れたなどのきっかけだけで行います。

区画の中にいるはずの人が外へ出てしまう、といった不具合は、キャラクターを移動させるだけで再現できます。

外へ出たことを検知して、その区画の開始地点へすぐ戻す処理を足してあげてください。

### 使用例: 2秒ごとの確認

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }
using { /Fortnite.com/Playspaces }

player_watchdog_component<public> := class<final_super>(component):
    @editable
    IntervalSeconds<public>:float = 2.0

    var Registered<private>:[player]logic = map{}

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(IntervalSeconds)
            Repair()

    # あるべき状態（今いる人は登録済み）と比べて直す
    Repair<private>():void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Present := Playspace.GetPlayers()
            var Next:[player]logic = map{}
            for (Player : Present):
                if (not Registered[Player]):
                    Print("registered a missing player")
                if (set Next[Player] = true) {}
            # いなくなった人は Next に入らないので、ここで消える
            set Registered = Next
```
（型チェック済み・v44.10）

取りこぼしを直すたびにログを残すので、元の原因を探す手がかりになります。退出した人は新しいmapに入らず、そのまま掃除されます。

## やりがちな失敗
- 初期化のときに他のentityを1回だけ探して、失敗したら、ログも出さずに止まってしまう。
- セッションの間ずっと残るストアを、作り直された後もそのまま使い続ける。
- 登録をまとめて捨てて、新しい登録まで消してしまう。
- spawnしたループが、ownerの終了後もcomponentを触る。

## 関連
- [componentのライフサイクル](ComponentLifecycle.md)
- [サブスクライブとcancelableの管理](SubscriptionAndCancelables.md)
- [非同期処理の防御パターン](ConcurrencyGuards.md)
