# 購読と cancelable の管理（寿命ごとに分ける）

> 要約: ラウンドをまたぐと処理が2回呼ばれる、退出した人の購読が残る…という場合は、Subscribeが返すcancelableを寿命ごとに分けて管理すると防げます。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API のシグネチャは v43.00 の digest の宣言と照合した）

## cancelableを捨てると何が起きるか

Subscribeの戻り値のcancelableは、捨ててもビルドが通ります。ただ、購読を張り直すたびに前の購読が残るので、ラウンドをまたぐと開始や終了のハンドラが二重に呼ばれることがあります。

また、途中で抜けた1人の分だけ外したい場合は、まとめて解除する仕組みでは足りません。PlayerAddedだけを購読して、もういるプレイヤーを処理しないと、取りこぼしも出ます。

そこで、cancelableは「シミュレーション寿命」「ラウンド寿命」「プレイヤー単位」の3つに分けて管理します。

## やり方

### 1. 購読とcancelable登録をinterfaceで一組にする

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Game }

# round_handler・cancelable_holder・round_subscriber は自作の interface（公式の型ではない。round_handler は 5 でも説明する）
round_handler<public> := interface:
    RoundEndedEvent<public>:event() = event(){}
    OnRoundStarted<public>()<suspends>:void
    OnRoundEnded<public>():void = RoundEndedEvent.Signal()

cancelable_holder<public> := interface:
    AddCancelables<public>(C:[]cancelable):void
    ClearCancelables<public>():void

round_subscriber<public> := interface(round_handler, cancelable_holder):

# 自作の拡張関数 BindRounds（公式 API ではない）。公式は GetFortRoundManager[] と SubscribeRoundStarted / SubscribeRoundEnded
(Entity:entity).BindRounds<public>(Target:round_subscriber):void =
    if (Manager := Entity.GetFortRoundManager[]):
        Started := Manager.SubscribeRoundStarted(Target.OnRoundStarted)
        Ended := Manager.SubscribeRoundEnded(Target.OnRoundEnded)
        Target.AddCancelables(array{Started, Ended})

# 呼ぶ側: OnBeginSimulation で購読を張り、OnEndSimulation で全部 Cancel する
round_feature_component<public> := class<final_super>(component, round_subscriber):
    var Cancelables:[]cancelable = array{}

    AddCancelables<override>(C:[]cancelable):void =
        set Cancelables += C

    ClearCancelables<override>():void =
        for (X : Cancelables):
            X.Cancel()
        set Cancelables = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Entity.BindRounds(Self)

    OnEndSimulation<override>():void =
        ClearCancelables()
        (super:)OnEndSimulation()

    OnRoundStarted<override>()<suspends>:void =
        Sleep(1.0)
```

登録先を引数で受け取らず、interface側に持たせています。こうすると、購読したのに登録し忘れる、という書き方ができなくなります。

round_handlerは5で説明するinterfaceで、OnRoundStartedは`<suspends>`、OnRoundEndedは普通の関数です。v43のdigestでは、購読する側のシグネチャはこうなっています。`SubscribeRoundStarted(Callback:type{_()<suspends>:void}):cancelable`と`SubscribeRoundEnded(Callback:type{_():void}):cancelable`です。

SubscribeRoundStartedは、ラウンドの進行中に購読するとコールバックをすぐ呼び、ラウンドが終わると打ち切ります。そのため、途中から作られたcomponentでも、開始済みかを自分で調べなくて大丈夫です。

注意したいのは、Scene Graphのcomponentは、ゲーム開始前の編集セッションでもOnBeginSimulationやOnSimulateが動くことです。UIの表示のように、ゲーム中だけやりたい処理は、OnRoundStarted側に書いてください。実機ではまだ確認していません。

cancelableの束ね方（cancelable_setなど）やラウンド状態のリセットは、[01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)と重なります。このページの中心は、寿命の分け方（2・3）と、ラウンド購読を型で強制する所です。

### 2. 寿命を分ける

| 系統 | 期間 | クリアのタイミング |
|---|---|---|
| シミュレーション寿命 | OnBeginSimulation〜OnEndSimulation | OnEndSimulation |
| ラウンド寿命（デバイスのTriggeredEventなど毎ラウンド張り直すもの） | ラウンド開始〜終了 | **ラウンド開始の先頭で必ずClearしてから購読**、ラウンド終了でもClear |
| プレイヤー単位（入力など） | そのプレイヤーの参加中 | 退出時（下記3） |

### 3. プレイヤー単位: 破棄のきっかけ（Tracking関数）と組で登録

```verse
# 断片
# 「この suspends 関数が戻ったら Cancel」
AddDisposableCancelable(Agent:agent, Tracking:type{_(:agent)<suspends>:void}, C:cancelable):void =
    spawn{ DisposeLater(Agent, Tracking, C) }
DisposeLater(Agent:agent, Tracking:type{_(:agent)<suspends>:void}, C:cancelable)<suspends>:void =
    Tracking(Agent)
    C.Cancel()
```

「このsuspends関数が戻ったらCancelする」という形です。Trackingには、プレイヤーごとの「退出」eventを待つ関数を渡してあげます。

退出したときとOnEndSimulationでそのeventをSignalすれば、まとめて解除できます。

別の方法として、プレイヤー単位のオブジェクトにCancelablesとDisposedEventを持たせることもできます。他のcomponentは`race: Controller.DisposedEvent.Await() / loop: ...`と書きます（[PerPlayerEntityPattern](PerPlayerEntityPattern.md)）。

### 4. 参加購読は「既存プレイヤーを先に流してから」購読する

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Game }
using { /Fortnite.com/Playspaces }

match_handler<public> := interface:
    OnPlay<public>(P:player):void
    OnLeave<public>(P:player):void

(Playspace:fort_playspace).SubscribeParticipants<public>(Handler:match_handler):[]cancelable =
    for (P : Playspace.GetPlayers()):
        Handler.OnPlay(P)
    Added := Playspace.PlayerAddedEvent().Subscribe(Handler.OnPlay)
    Removed := Playspace.PlayerRemovedEvent().Subscribe(Handler.OnLeave)
    array{Added, Removed}

# 呼ぶ側: シミュレーション寿命の購読として保持し、終了時に Cancel する
match_feature_component<public> := class<final_super>(component, match_handler):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = Playspace.SubscribeParticipants(Self)

    OnEndSimulation<override>():void =
        for (S : Subscriptions):
            S.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnPlay<override>(P:player):void = {}
    OnLeave<override>(P:player):void = {}
```

先にGetPlayersで、もういるプレイヤーにOnPlayを呼んでから、追加と退出を購読しています。これで最初からいる人を取りこぼしません。

cancelableは捨てずに配列で返しています。呼ぶ側で保持して、寿命に合わせてCancelしてください（上の2・3）。

### 5. interfaceに初期値付きeventと既定実装を持たせる（mixin）

```verse
# 断片（1 の完全なサンプルに同じ宣言がある）
round_handler<public> := interface:
    RoundEndedEvent<public>:event() = event(){}
    OnRoundStarted<public>()<suspends>:void
    OnRoundEnded<public>():void = RoundEndedEvent.Signal()
```

interfaceに、eventの初期値とOnRoundEndedの中身まで書いています。実装する側は`race: AwaitStart() / RoundEndedEvent.Await()`と書くだけで、ラウンドが終わったときに待機を止められます。

### 6. 標準の初期化手順（Manager系）

1. OnBeginSimulationで、ラウンド購読をバインドします。
2. `OnRoundStarted<suspends>`で本処理を始めます（ラウンド寿命の購読はここで張ります）。
3. 必要なら、参加と退出の購読をします（4.）。

## やってしまいがちなこと

`Subscribe(...)`の戻り値を捨てたり、ラウンド開始でClearせずに購読を張り直したりすると、前の購読が残ります。

もう一つ、ラウンドの境目でデバイスは初期状態に戻ります。それを忘れて、前のラウンドの状態を前提にしないようにしましょう。

## 確認したこと
- 未検証: このページは設計パターンで、APIのシグネチャはv43.00のdigestの宣言と照合しています。
- 未検証: ゲーム開始前の編集セッションでもOnBeginSimulation / OnSimulateが動くこと（公式ドキュメントの記載で、実機では確かめていません）。
- SubscribeRoundStartedがすぐ呼ぶ・打ち切る動きは、digest（v44.00）の説明によるものです。

## 関連
- [01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
