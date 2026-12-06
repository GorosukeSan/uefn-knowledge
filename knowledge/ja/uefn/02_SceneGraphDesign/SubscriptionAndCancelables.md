# 購読と cancelable の管理（寿命ごとに分ける）

> 要約: Subscribe の戻り値 cancelable を「シミュレーション寿命」「ラウンド寿命」「プレイヤー単位」の 3 系統で管理し、interface で「購読と登録」を型レベルで一組にする。ラウンドをまたいだ二重購読と退出者の購読残りを防ぐ。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API のシグネチャは v43.00 の digest の宣言と照合した）

## 問題 / 背景
- ラウンド購読の戻り値（cancelable）を捨ててもビルドは通る。購読を張り直すたびに前の購読が残り、ラウンドをまたぐとラウンド開始/終了ハンドラが二重に呼ばれることがある。
- 途中で抜けた 1 人の購読だけを外したいとき、まとめて解除する仕組みでは足りない。
- 途中参加者を取りこぼす購読順序（PlayerAdded だけ購読し既存プレイヤーを処理しない）。

## 解決策

### 1. 購読と cancelable 登録を interface で一組にする
登録先を引数で受けず、interface 側に持たせることで「登録忘れ」を書けなくする。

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
（型チェック済み・v44.00）
- `round_handler` は下の 5 の interface（`OnRoundStarted<suspends>` / `OnRoundEnded`）。v43 digest のシグネチャは `SubscribeRoundStarted(Callback:type{_()<suspends>:void}):cancelable`、`SubscribeRoundEnded(Callback:type{_():void}):cancelable`。
- cancelable の束ね方（`cancelable_set` 等）とラウンド状態のリセットは [01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md) と重なる。このページは寿命の分け方（2・3）とラウンド購読の型による強制が主題。

### 2. 寿命を分ける
| 系統 | 期間 | クリアのタイミング |
|---|---|---|
| シミュレーション寿命 | OnBeginSimulation〜OnEndSimulation | OnEndSimulation |
| ラウンド寿命（デバイスの TriggeredEvent など毎ラウンド張り直すもの） | ラウンド開始〜終了 | **ラウンド開始の先頭で必ず Clear してから購読**、ラウンド終了でも Clear |
| プレイヤー単位（入力など） | そのプレイヤーの参加中 | 退出時（下記 3） |

### 3. プレイヤー単位: 破棄のきっかけ（Tracking 関数）と組で登録
```verse
# 断片
# 「この suspends 関数が戻ったら Cancel」
AddDisposableCancelable(Agent:agent, Tracking:type{_(:agent)<suspends>:void}, C:cancelable):void =
    spawn{ DisposeLater(Agent, Tracking, C) }
DisposeLater(Agent:agent, Tracking:type{_(:agent)<suspends>:void}, C:cancelable)<suspends>:void =
    Tracking(Agent)
    C.Cancel()
```
- Tracking はプレイヤーごとの「退出」event を待つ関数。退出時と OnEndSimulation でその event を Signal して一括解除する。
- 別解: プレイヤー単位オブジェクトに `Cancelables` と `DisposedEvent` を持たせ、他 component は `race: Controller.DisposedEvent.Await() / loop: ...` と書く（[PerPlayerEntityPattern](PerPlayerEntityPattern.md)）。

### 4. 参加購読は「既存プレイヤーを先に流してから」購読する
購読の戻り値（cancelable）は捨てず、配列で返す。呼ぶ側が寿命に合わせて Cancel する（上の 2・3）。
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
（型チェック済み・v44.00）

### 5. interface に初期値付き event と既定実装を持たせる（mixin）
```verse
# 断片（1 の完全なサンプルに同じ宣言がある）
round_handler<public> := interface:
    RoundEndedEvent<public>:event() = event(){}
    OnRoundStarted<public>()<suspends>:void
    OnRoundEnded<public>():void = RoundEndedEvent.Signal()
```
実装側は `race: AwaitStart() / RoundEndedEvent.Await()` と書くだけでラウンド終了時に待機を止められる。

### 6. 標準の初期化手順（Manager 系）
1. `OnBeginSimulation` でラウンド購読をバインド。
2. `OnRoundStarted<suspends>` で本処理開始（ラウンド寿命の購読はここで張る）。
3. 必要なら参加/退出購読（4.）。

## アンチパターン
- `Subscribe(...)` の戻り値を捨てる。
- ラウンド開始で Clear せずに購読を張り直す。
- ラウンド境界でデバイスが初期状態に戻ることを忘れ、前ラウンドの状態を前提にする。

## 関連
- [01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
