# 自前 event の待ち方（Await ループと v43 の Subscribe）と非 suspends ハンドラからの橋渡し

> 要約: v43.00 から自前の `event(t)` は `listenable(t)` になり、`Subscribe` できる（戻り値は `cancelable`）。component では `OnSimulate` の `loop: Event.Await()` で待つ書き方も引き続き使え、cancelable の管理が要らない。待てない場所（`OnReceive` やコールバック）からは `Signal` だけして、待機側で処理する。外に公開するイベントは `MakeProxyListenable` で Signal できない形にして出す。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## 問題 / 背景
- v43.00 の digest では `event(t) := class(signalable(t), awaitable(t), listenable(t))` で、`listenable(t)` の継承に `@available{MinUploadedAtFNVersion := 4300}` が付く。`Subscribe(Callback(:t):void)<transacts>:cancelable` が追加された（digest の宣言）。`event(int)` / `event()` の Subscribe、戻り値への `Cancel()`、`event(int)` を `listenable(int)` 型に代入する書き方はビルドが通る（ビルドで確認（v43.00））。実行時にも、`event(int)` に Subscribe した関数へ `Signal(7)` の値が届き、`Cancel()` のあとの `Signal(8)` は届かなかった（確認済み（v43.00））。**v43 より前にアップロードした島では見えない**（`@available` の意味 → [ApiBehaviorGotchas](ApiBehaviorGotchas.md)）。
- v42 まで `event(t)` は `signalable` + `awaitable` だけで、`MyEvent.Subscribe(Handler)` は 3506 になった。Subscribe できたのはデバイスなどの `listenable` だけで、自前 event は Await ループで待つしかなかった。
- v43 で入ったのは **`event` 自体への Subscribe 追加**で、別の型を経由して購読する形ではない。
- `OnReceive`（scene_event の受信）やイベントハンドラは `<suspends>` ではないため、その場で待てない。

## 解決策

### 1. component では OnSimulate の Await ループで待つ
シミュレーション終了（component の除去、セッション終了）で自動的にキャンセルされるので、cancelable の管理が要らない。v43 以降も有効で、多くの場合こちらの方が後始末が楽。

#### 1 回だけ待つ場合
`Await()` の戻り値（Signal に渡された値）をそのまま使う。「最初の 1 回が来るまで先へ進まない」ときに選ぶ。下のサンプルの `AwaitFirstState`。

#### 繰り返し待つ場合（loop）
`loop` の中で `Await()` する。来るたびに同じ処理をするときに選ぶ。下のサンプルの `WatchStates`。

#### 別の待ちと競わせる場合（race）
ラウンド単位で止めたいときは、終了イベントと race させる。先に終わった枝が勝ち、loop の枝はキャンセルされる。下のサンプルの `WatchUntilRoundEnded`。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 状態が変わるたびに表示を更新する component
state_view_component<public> := class<final_super>(component):
    # 状態を変える側（別の component など）が Signal する
    StateChangedEvent<public>:event(int) = event(int){}
    # ラウンドを終える側が Signal する
    RoundEndedEvent<public>:event() = event(){}

    # component が動き始めると呼ばれる。component の除去やセッション終了で自動的にキャンセルされる
    OnSimulate<override>()<suspends>:void =
        loop:
            FirstState := AwaitFirstState()   # 戻り値は Signal に渡された値
            HandleStateChanged(FirstState)
            WatchUntilRoundEnded()            # ラウンドが終わると戻り、次のラウンドの最初の状態を待つ

    # 1 回だけ待つ: Await の戻り値をそのまま返す
    AwaitFirstState()<suspends>:int =
        StateChangedEvent.Await()

    # 繰り返し待つ: loop の中で Await する。止めるのは外側の race
    WatchStates()<suspends>:void =
        loop:
            NewState := StateChangedEvent.Await()
            HandleStateChanged(NewState)

    # 別の待ちと競わせる: 先に終わった枝が勝ち、残りの枝はキャンセルされる
    WatchUntilRoundEnded()<suspends>:void =
        race:
            RoundEndedEvent.Await()
            WatchStates()

    HandleStateChanged(NewState:int):void =
        Print("状態: {NewState}")
```
（型チェック済み・v44.00）

### 2. v43 以降: 自前 event を Subscribe する
- 戻り値の `cancelable` を必ず保持し、終了時に `Cancel()` する（捨てると二重購読 → [SubscriptionLifecycle](SubscriptionLifecycle.md)）。
- `Signal` は Subscribe したコールバックを**同期的に**呼ぶ（digest の `signalable.Signal` の説明）。コールバックは `<suspends>` にできないので、待ちが要る処理はコールバックから spawn するか、1 の Await ループにする。
- `Subscribe` と `Cancel` は `<transacts>`。失敗コンテキストの中で呼ぶと巻き戻りの対象になる（→ [AtomicTransactions](AtomicTransactions.md)）。
#### 購読して cancelable を持つ場合
待たずに「来たら関数を呼ぶ」だけでよいとき、または component 以外の場所で受けたいときに選ぶ。`OnBeginSimulation` で購読し、`OnEndSimulation` で解除する。
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

score_board_component<public> := class<final_super>(component):
    # 点数を変える側が Signal する
    ScoreChanged<public>:event(int) = event(int){}
    # Subscribe の戻り値。解除するまで持っておく
    var ScoreSubscription<private>:?cancelable = false

    # 動き始めたときに 1 回だけ購読する
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set ScoreSubscription = option{ScoreChanged.Subscribe(OnScoreChanged)}

    # 止まるときに解除する（OnSimulate はこの前にキャンセル済み）
    OnEndSimulation<override>():void =
        if (Subscription := ScoreSubscription?):
            Subscription.Cancel()
        set ScoreSubscription = false
        (super:)OnEndSimulation()

    # Signal の中で同期的に呼ばれる。<suspends> にはできない
    OnScoreChanged(NewScore:int):void =
        Print("点数: {NewScore}")
```
（型チェック済み・v44.00）

### 3. 公開するイベントは `MakeProxyListenable` で Signal できない形にする（v43）
- `MakeProxyListenable(L:listenable(payload))<reads><converges>:proxy_listenable(payload)` は、中身の listenable を隠したラッパーを返す。Subscribe / Await は中身に転送され、キャストで元の `event` に戻せないので、外部から勝手に `Signal` されない（digest の宣言）。v42 までは `MakeProxyListenable` が無く、公開イベントを Signal できない形で出す標準の方法が無かった。
- 確認済み（v43.00）: 元の event に `Signal(5)` すると proxy の Await が 5 を受け取り、proxy に Subscribe したコールバックにも 5 が届いた。`Signal(7)` の直後には、proxy 経由と元への直接の Subscribe の両方に 7 が入っていた（同じ Signal の中で同期的に届く）。元の event を隠しても、受け取り側の挙動は変わらない。
- 届いたかを race で待ちを打ち切った直後に読むと、まだ届いていないように見えることがある。Subscribe 側の確認は Signal の後に読む。
- 想定される書き方は「非公開の `event` フィールド＋公開の `listenable` フィールド」。v43 で入った「前に宣言した `<final>` で非 `@editable` のフィールドを初期化式で参照できる」規則の主な用途がこれ（→ [ClassInitialization](ClassInitialization.md)）。`MakeProxyListenable` は `<converges>` なので初期化式で呼べる。
- 標準の `playable` インターフェースも「protected の event ＋ public の listenable」の形で作られている（→ [TimerAndPlayable](TimerAndPlayable.md) の 4）。
- 受け取り側の引数型は `listenable(t)` にすると、自前 event でもデバイスのイベントでも渡せる。Await だけでよければ `awaitable(t)`（→ [EventAndTaskSemantics](EventAndTaskSemantics.md) の 3）。
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

door_component<public> := class<final_super>(component):
    # Signal できるのはこの component の中だけ
    OpenedEventInternal<private><final>:event() = event(){}
    # 外に見せるのは Await / Subscribe だけできる形
    OpenedEvent<public><final>:listenable() = MakeProxyListenable(OpenedEventInternal)

    # 扉を開ける側（スイッチの処理など）が呼ぶ
    Open<public>():void =
        OpenedEventInternal.Signal()

# 同じ entity に置いて、扉が開くたびに知らせる component
door_alarm_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Door := Entity.GetComponent[door_component]):
            loop:
                AwaitOpened(Door.OpenedEvent)
                Print("扉が開いた")

    # 引数を listenable() にすると、自前 event でもデバイスのイベントでも渡せる
    AwaitOpened(Opened:listenable())<suspends>:void =
        Opened.Await()
```
（型チェック済み・v44.00）

### 4. 非 suspends の入口では Signal だけ、本処理は待機側
```verse
# 断片
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Join := join_request_event[SceneEvent], not Busy?):
        JoinEvent.Signal(Join.Agent)
    false                                    # ブロードキャストは消費しない
OnSimulate<override>()<suspends>:void =
    loop:
        Agent := JoinEvent.Await()
        RunGame(Agent)                        # 実行中に来た要求は自然に無視される
```
この形にすると「1人ずつ逐次処理」も自然に書ける。単発の時間のかかる処理なら `spawn{}`（→ [SpawnGenerationGuard](SpawnGenerationGuard.md)）。

### 5. OnReceive の戻り値 true は伝播を止める
`OnReceive` が `true` を返すと `SendDown` / `SendUp` の次の entity への伝播が止まる（digest で明記）。同じ entity の残りの component には届く（確認済み（v43.00）→ [02_SceneGraphDesign/SceneEventConsumption](../02_SceneGraphDesign/SceneEventConsumption.md)）。全体通知（プレイヤー参加/退出、強制移動など）を最初に受けた component が `true` を返すと、走査順で後ろの entity（後から追加したものほど後ろになりがち）に届かない。
- ブロードキャスト性のイベントでは `true` を返さない。消費するのは「自分が対象のときだけ」に統一する。
- 受信順は固定とみなさない。

### 6. interface に event フィールドとデフォルト実装を持たせる（mixin）
```verse
# 断片
has_round_end := interface:
    RoundEndedEvent<public>:event() = event(){}
    OnRoundEnded<public>():void = RoundEndedEvent.Signal()
```
実装側は `race: AwaitStart() / RoundEndedEvent.Await()` と書くだけでラウンド終了時に待機を止められる。

### 7. event の Signal の意味
- Await している者がいない時点の Signal は破棄される（公式ドキュメント）。Await ループの処理中（次の Await に戻る前）に来た Signal も失われる。4 の「実行中に来た要求は自然に無視される」はこの性質による。取りこぼしてはいけない通知は、状態に記録してから Signal する。
- `Signal` の最中に新しく `Await` したタスクは、その Signal では起きず次の Signal まで待つ（digest の説明）。
- 1回の Signal で、それまでに Await していた待ち手が**全員**、待った順に再開する（digest の説明）。1 の `RoundEndedEvent` や 6 の mixin を複数の待ち手で共有すれば、1回の Signal で全員が止まる。確認済み（v43.00）: `event()` を Await している 3 つの task が、Signal 1 回で全員再開した。詳細 → [EventAndTaskSemantics](EventAndTaskSemantics.md)。

### 8. `event(tuple(int))` には Verse から Signal できない（ビルドで確認（v43.00〜v43.12））
- UMG 側のボタンの `event` は `event(tuple())`（引数なし）と `event(tuple(int))` の 2 種。後者に `Signal(1)`・`Signal((19))`・`T:tuple(int)=(19)`・`array{19}`・`(19,)` のどれを渡しても 3509 か構文エラーになる。括弧は単なる括弧で、1 要素のタプルは作れない（実際にボタンが押されたときだけ、画面側が Signal できる）。
- 回避: 同じ処理へ流す再現用のイベント `event(int)` を並べ、本物のボタンと `race` で待つ。UMG 側のイベント型を `event(int)` にできるなら、直接 Signal できる。
```verse
# 断片
SimulatedMenuButtonEvent<public>:event(int) = event(int){}
# 受け側: race: Widget.MenuButtonEvent.Await() / SimulatedMenuButtonEvent.Await() を同じ処理に流す
```
- 引数なしのボタンは `event` を直接 Signal できる（本物のクリックと同じ経路）。

## アンチパターン
- v43 で Subscribe した cancelable を捨てる。
- 公開フィールドに生の `event` を出し、外部から Signal できる状態にする（`MakeProxyListenable` を使う）。
- `OnReceive` で長い処理を同期的にやろうとする / scene_event をとりあえず `true` で消費する。

## 関連
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- [SubscriptionLifecycle](SubscriptionLifecycle.md)
- [AtomicTransactions](AtomicTransactions.md)
- [ClassInitialization](ClassInitialization.md)
- [TimerAndPlayable](TimerAndPlayable.md)
- [EventAndTaskSemantics](EventAndTaskSemantics.md)
- [02_SceneGraphDesign/SceneEventConsumption](../02_SceneGraphDesign/SceneEventConsumption.md)
- [SpawnGenerationGuard](SpawnGenerationGuard.md)
