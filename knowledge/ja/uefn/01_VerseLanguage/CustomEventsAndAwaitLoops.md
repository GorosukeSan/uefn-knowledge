# 自前 event の待ち方（Await ループと v43 の Subscribe）と非 suspends ハンドラからの橋渡し

> 要約: 自分で作ったイベントを待ちたい、待てない場所から処理をつなぎたい、外から勝手にSignalされたくない、というときの書き方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## できることと困るところ

v43.00から、自前の`event(t)`は`listenable(t)`になり、`Subscribe`できます。戻り値は`cancelable`です。componentでは、`OnSimulate`の中の`loop: Event.Await()`で待つ書き方も使えて、こちらは`cancelable`の管理が要りません。

困るのは、`OnReceive`（scene_eventの受信）やイベントハンドラが`<suspends>`ではないことです。そこでは待てないので、`Signal`だけして、待つ側で処理してあげます。

digestでは`event(t) := class(signalable(t), awaitable(t), listenable(t))`となっています。`Subscribe(Callback(:t):void)<transacts>:cancelable`も持っています。`event(int)`に登録した関数へ`Signal(7)`の値が届き、`Cancel()`の後の`Signal(8)`は届きません。`event()`のSubscribeや、`event(int)`を`listenable(int)`型に代入する書き方もビルドが通ります。

ただし、`@available{MinUploadedAtFNVersion := 4300}`が付いているので、v43より前にアップロードした島では見えません（[ApiBehaviorGotchas](ApiBehaviorGotchas.md)）。v42までの`event(t)`は`signalable`と`awaitable`だけで、`MyEvent.Subscribe(Handler)`は3506でした。

## 待ち方とつなぎ方

### 1. componentではOnSimulateのAwaitループで待つ

（型チェック済み・v44.00）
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

このcomponentは、状態が変わるたびに表示を更新します。シミュレーションが終わると自動でキャンセルされるので、多くの場合、`Subscribe`より後始末が楽です。

#### 1回だけ待つ場合

`AwaitFirstState`のように、`Await()`の戻り値（Signalに渡した値）をそのまま使います。最初の1回が来るまで先へ進みたくないときに選んでください。

#### 繰り返し待つ場合（loop）

`WatchStates`のように、`loop`の中で`Await()`します。来るたびに同じ処理をしたいときの形です。

#### 別の待ちと競わせる場合（race）

ラウンド単位で止めたい場合は、`WatchUntilRoundEnded`のように終了イベントと`race`させます。先に終わった枝が勝つので、ラウンドが終わればloopの枝はキャンセルされます。

### 2. v43以降: 自前eventをSubscribeする

#### 購読してcancelableを持つ場合

（型チェック済み・v44.00）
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

「来たら関数を呼ぶ」だけでいいときや、component以外で受けたいときはこちらです。`OnBeginSimulation`で購読して、`OnEndSimulation`で解除してあげましょう。戻り値の`cancelable`は必ず持っておいて、終了時に`Cancel()`します。捨ててしまうと二重購読の原因になります（[SubscriptionLifecycle](SubscriptionLifecycle.md)）。

`Signal`は、Subscribeしたコールバックをその場で呼び出します（`signalable.Signal`の説明の通りです）。コールバックは`<suspends>`にできないので、待ちが要る処理はコールバックから`spawn`するか、1のAwaitループにしてください。

`Subscribe`と`Cancel`は`<transacts>`なので、失敗コンテキストの中で呼ぶと巻き戻りの対象になります（[AtomicTransactions](AtomicTransactions.md)）。v42までに`event(t)`用のSubscribe拡張メソッドを自作していた場合は、削除して標準の`Subscribe`を使ってください。

### 3. 公開するイベントは`MakeProxyListenable`でSignalできない形にする

（型チェック済み・v44.00）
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

扉が開いたことを知らせるcomponentです。`Signal`できるのはdoor_componentの中だけで、外にはAwaitとSubscribeだけできる形を見せています。生のeventを公開してしまうと、外から勝手に「開いた」と`Signal`できてしまいます。

宣言は`MakeProxyListenable(L:listenable(payload))<reads><converges>:proxy_listenable(payload)`です。中身を隠したラッパーを返すので、キャストで元の`event`に戻すこともできません。v42まではこの関数が無く、公開イベントを`Signal`できない形で出す標準の方法がありませんでした。

元の`event`に`Signal(5)`すると、proxyの`Await`が5を受け取り、proxyに登録したコールバックにも5が届きます。`Signal(7)`の直後には、proxy経由と元への直接の購読の両方に7が入っていました。同じ`Signal`の中で同期的に届きます。ただし、`race`で待ちを打ち切った直後に読むと、まだ届いていないように見えることがあります。Subscribe側の確認は、`Signal`の後に読んでください。

想定される書き方は「非公開の`event`フィールド＋公開の`listenable`フィールド」です。`MakeProxyListenable`は`<converges>`なので初期化式で呼べます。前に宣言した`<final>`で非`@editable`のフィールドを参照できる決まりは、主にここで使います（[ClassInitialization](ClassInitialization.md)）。標準の`playable`インターフェースも同じ形です（[TimerAndPlayable](TimerAndPlayable.md)の4）。

受け取る側の引数を`listenable(t)`にしておくと、自前のeventでもデバイスのイベントでも渡せます。`Await`だけでよければ`awaitable(t)`で大丈夫です（[EventAndTaskSemantics](EventAndTaskSemantics.md)の3）。

### 4. 非suspendsの入口ではSignalだけ、本処理は待機側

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

`OnReceive`では`Signal`するだけにして、時間のかかる処理は`OnSimulate`のloopで行います。1人ずつ順番に処理する形も、自然に書けます。1回だけの長い処理なら`spawn{}`を使ってください（[SpawnGenerationGuard](SpawnGenerationGuard.md)）。

### 5. OnReceiveの戻り値trueは伝播を止める

`OnReceive`が`true`を返すと、`SendDown` / `SendUp`で次のentityへ伝わるのが止まります。同じentityの残りのcomponentには届きます（[02_SceneGraphDesign/SceneEventConsumption](../02_SceneGraphDesign/SceneEventConsumption.md)）。

プレイヤーの参加や退出、強制移動のような全体への通知を、最初に受けたcomponentが`true`にすると、順番が後ろのentityに届きません。後から追加したものほど後ろになりがちです。全体に知らせるイベントでは`true`を返さず、「自分が対象のときだけ」消費するようにしましょう。受け取る順番は固定だと思わないでください。

### 6. interfaceにeventフィールドとデフォルト実装を持たせる（mixin）

```verse
# 断片
has_round_end := interface:
    RoundEndedEvent<public>:event() = event(){}
    OnRoundEnded<public>():void = RoundEndedEvent.Signal()
```

実装する側は`race: AwaitStart() / RoundEndedEvent.Await()`と書くだけで、ラウンドが終わったときに待ちを止められます。

### 7. eventのSignalの意味

待っている側がいないときの`Signal`は捨てられます。Awaitループが処理中で、次の`Await`に戻る前に来た`Signal`も失われます。4で「実行中に来た要求は無視される」のは、この性質のためです。取りこぼせない通知は、状態に記録してから`Signal`してください。

また、`Signal`の最中に新しく`Await`したタスクは、その回では起きず、次の`Signal`まで待ちます。逆に、それまでに`Await`していたタスクは、1回の`Signal`で全員が待った順に再開します。1の`RoundEndedEvent`や6のmixinを共有すれば、1回で全員が止まるわけです。詳しくは[EventAndTaskSemantics](EventAndTaskSemantics.md)にあります。

### 8. `event(tuple(int))`にはVerseからSignalできない

UMG側のボタンの`event`には、`event(tuple())`（引数なし）と`event(tuple(int))`の2種類があります。後者は、`Signal(1)`・`Signal((19))`・`T:tuple(int)=(19)`・`array{19}`・`(19,)`のどれを渡しても、3509か構文エラーになります。括弧はただの括弧で、1要素のタプルは作れません。`Signal`できるのは、実際にボタンが押されたときの画面側だけです。

```verse
# 断片
SimulatedMenuButtonEvent<public>:event(int) = event(int){}
# 受け側: race: Widget.MenuButtonEvent.Await() / SimulatedMenuButtonEvent.Await() を同じ処理に流す
```

回避するには、同じ処理へ流すための`event(int)`を並べて、本物のボタンと`race`で待ちます。UMG側の型を`event(int)`にできるなら、直接`Signal`できます。引数なしのボタンは、`event`を直接`Signal`できて、本物のクリックと同じ経路になります。

## やってしまいがちな書き方

`Subscribe`した`cancelable`を捨てる、生の`event`を公開する、`OnReceive`で長い処理をその場でやろうとする、`scene_event`をとりあえず`true`にする。どれも後で困るので、気を付けてください。

## 確認したこと
- 確認済み（v43.00）: 実行時のSubscribeとCancelの動き、`MakeProxyListenable`経由の受け取り、`OnReceive`が`true`でも同じentityに届くこと、`event()`をAwaitしている3つのタスクが1回の`Signal`で全員再開すること。
- ビルドで確認（v43.00）: `event(int)` / `event()`のSubscribeや代入が通ること。
- ビルドで確認（v43.00〜v43.12）: 節8の`event(tuple(int))`に`Signal`できないこと。
- digestの宣言・説明で確認: `Subscribe`の追加と`@available`、`MakeProxyListenable`、`Signal`の呼び出し順、`OnReceive`の戻り値、`Await`の順番。
- 公式ドキュメントで確認: 待ち手がいない`Signal`が捨てられること。

## 関連
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- [SubscriptionLifecycle](SubscriptionLifecycle.md)
- [AtomicTransactions](AtomicTransactions.md)
- [ClassInitialization](ClassInitialization.md)
- [TimerAndPlayable](TimerAndPlayable.md)
- [EventAndTaskSemantics](EventAndTaskSemantics.md)
- [02_SceneGraphDesign/SceneEventConsumption](../02_SceneGraphDesign/SceneEventConsumption.md)
- [SpawnGenerationGuard](SpawnGenerationGuard.md)
