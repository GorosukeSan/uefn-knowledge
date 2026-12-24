# skilled_interaction_device

> 要約: 動くゲージをちょうどよい所で止める、タイミング合わせのミニゲームを出すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
鍵開け、発電機の修理、釣りの合わせのように、押すだけでは終わらせたくない操作に使います。成功・失敗だけでなく、1回ごとの入力がPERFECT・GOOD・外れのどれだったかも分かります。

## 使い方
扉に触ると鍵開けが始まり、成功すると扉が消えます。失敗したら警報です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

lockpick_device := class(creative_device):

    @editable
    DoorButton:button_device = button_device{}

    @editable
    Lockpick:skilled_interaction_device = skilled_interaction_device{}

    @editable
    Door:creative_prop = creative_prop{}

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            DoorButton.InteractedWithEvent.Subscribe(OnDoorTouched)
            Lockpick.InteractionSucceededEvent.Subscribe(OnSucceeded)
            Lockpick.InteractionFailedEvent.Subscribe(OnFailed)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDoorTouched(Agent:agent):void =
        if (Lockpick.BeginInteraction[Agent]) {}

    OnSucceeded(Agent:agent):void =
        Door.Hide()
        DoorButton.Disable()

    OnFailed(Agent:agent):void =
        AlarmTrigger.Trigger(Agent)
```

ゲージは0.0から1.0へ動きます。GOODゾーン（*Good Zone*）の中に、さらに狭いPERFECTゾーン（*Perfect Zone*）があります。`SuccessTarget`の回数だけ成功すれば完了、`FailureLimit`の回数だけ外すか、時間切れになると失敗です。*Success Target*のデフォルトは「なし」なので、成功の回数で終わらせるなら、1以上を入れておきます。「PERFECT入力時の挙動」（*Perfect Input Behavior*）はデフォルトで「即時成功」なので、PERFECTゾーンに1回入れば、回数に届かなくても成功します。毎回同じ数え方にするなら*No Special Behavior*に変えます。

### 終わり方は3つある
終わりは`InteractionSucceededEvent`、`InteractionFailedEvent`、`InteractionCanceledEvent`のどれかで届きます。倒された・ダウンした・途中で無効にしたときは、失敗ではなく中断です。開始時に音や見た目を付けたなら、3つとも片付けの処理につなぎます。

設定によっては何人も同時に遊べます。1人の結果を待つ処理では、イベントで届いた人が本人かを確かめます。

### 難しさを変える
速さや範囲の広さは変数なので、コードから変えられます。効くのは、次に始まる回からです。

```verse
# 扉の段階が上がるほど、速く、狭くする
SetDifficulty(Device:skilled_interaction_device, Level:int):void =
    set Device.MeterSpeed = 60.0 + 20.0 * Level
    set Device.GoodZoneSize = Max(0.1, 0.35 - 0.05 * Level)
```

`GoodZoneSize`はゲージ全体に対する割合、`PerfectZoneSize`はGOODゾーンに対する割合です。基準が違うので、`GoodZoneSize`を狭めるとPERFECTゾーンも一緒に狭くなります。

### 順番待ちの列を作る
`MaximumQueuedPlayers`を使うと、入れない人を列に並ばせておけます。列の進め方は、詳細パネルの「キュー実行タイプ」（*Queue Execution Type*）で選びます。空きがあればすぐに始まり、なければ`QueueAgentEvent`、順番が来ると`AdvanceAgentFromQueueEvent`が届きます。

列から外すのは`RemoveFromQueue`、遊んでいる人を止めるのは`EndInteraction`です。片方だけでは、もう片方はそのまま残ります。

## 動きと注意点
- 列を使っていないときに`BeginInteraction`を呼ぶと、その人が遊んでいる途中の回は中断されます。
- `BeginInteraction`と`EndInteraction`は失敗することがあるので、`if`の条件で呼びます。
- `Disable`すると、遊んでいる人は中断、列の人は列から外れます。

## 宣言
```verse
# Used to create a minigame which expects specific input timing from the player.
# Visuals may vary, but always feature a scrubber that moves from 0.0 to 1.0.
# Good and perfect zones are defined on the device, describing at what point the player must provide input to succeed.
skilled_interaction_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Begins the interaction for the provided `agent`.
    # Will cancel any other interactions already in progress for the `agent` if a queue is not being utilized.
    # If a queue is being utilized and duplicate player entries are not allowed then any duplicate player entries in the queue will not be added.
    # If the number of agents requesting interact fits into the current interaction configuration, then those agents will begin
    # interact immediately and skip the queue entirely.
    BeginInteraction<public>(Agent:agent)<transacts><decides>:void = external {}

    # Begins the interaction for the provided `agent`(s).
    # Will cancel any other interactions already in progress for the `agent` if a queue is not being utilized.
    # If a queue is being utilized and duplicate player entries are not allowed then any duplicate player entries in the queue will not be added.
    # If the number of agents requesting interact fits into the current interaction configuration, then those agents will begin
    # interact immediately and skip the queue entirely.
    BeginInteraction<public>(Agents:[]agent)<transacts><decides>:void = external {}

    # Cancels the interaction, if in progress, for the provided `agent`.
    # Does not clear the queue of any agent awaiting interaction
    EndInteraction<public>(Agent:agent)<transacts><decides>:void = external {}

    # Cancels the interaction, if in progress, for the provided `agent`(s).
    # Does not clear the queue of any agent awaiting interaction
    EndInteraction<public>(Agents:[]agent)<transacts><decides>:void = external {}

    # Remove `agent`(s) from the queue, has the option to remove all entries that exist for that agent or not
    #  This does not end the interaction for any agents.
    #  Returns the number of agents that were removed.
    RemoveFromQueue<public>(Agents:[]agent, AllEntries:logic):int = external {}

    # Clears the queue of all `agent`(s).
    #  Returns an array of all the players that were still in the queue.
    ClearQueue<public>():[]agent = external {}

    # Gets the queue of `agent`(s) who are awaiting interaction.
    GetQueue<public>():[]agent = external {}

    # Gets the `agent`(s) who are currently interacting
    GetInteractingAgents<public>():[]agent = external {}

    # Signaled when the `agent` provides a perfect input.
    # Perfect input occurs when input is provided while the scrubber is within the device's *Perfect Zone*.
    # Sends the `agent` that provided the input.
    # Sends the `float` position of the meter scrubber from `0.0` to `1.0`.
    PerfectInputTriggeredEvent<public>:listenable(tuple(agent, float)) = external {}

    # Signaled when the `agent` provides a good input.
    # Good input occurs when input is provided while the scrubber is within the *Good Zone* (excluding the *Perfect Zone*).
    # Sends the `agent` that provided the input.
    # Sends the `float` position of the meter scrubber from `0.0` to `1.0`.
    GoodInputTriggeredEvent<public>:listenable(tuple(agent, float)) = external {}

    # Signaled when the `agent` provides a bad input.
    # Bad input occurs when input is provided while the scrubber is outside the *Good Zone*.
    # Sends the `agent` that provided the input.
    # Sends the `float` position of the meter scrubber from `0.0` to `1.0`.
    BadInputTriggeredEvent<public>:listenable(tuple(agent, float)) = external {}

    # Signaled when the `agent` starts an interaction.
    # Input is the `agent` which started interacting with the device.
    InteractionStartedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` succeeds at the interaction.
    # The interaction is completed depending on the device's configuration.
    # * Once the device's *Success Target* is reached.
    # * Upon a perfect input if using *Instant Success Perfect Behavior*.
    InteractionSucceededEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` fails the interaction.
    # The interaction can be failed in several ways
    # * If the number of bad inputs reaches the *Failure Limit*.
    # * If the interaction has an *Interaction Time Limit* that expires.
    InteractionFailedEvent<public>:listenable(agent) = external {}

    # Signaled when the interaction is interrupted.
    # The interaction can be interrupted in several ways.
    # * If the participating `agent` is eliminated or enters a downed state.
    # * If *Deactivate* is called while the interaction is in progress.* If *Disable* is called while the interaction is in progress.
    InteractionCanceledEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` is put into the queue but has not started an interaction.
    # If an agent skips the queue and is put directly into interacting, this event is skipped.
    QueueAgentEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` has been removed from the queue.
    # This can happen in a few ways
    # * An agent is removed without advancing into an interaction.
    # * If `Disable` is called while an agent is in the queue.
    # * The queue size is shrunk, causing agents to be removed.
    RemoveAgentFromQueueEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` moves from the queue into interacting.
    #  An agent enters the queue if BeginInteract is called for them but there is no room for them to begin an interaction given the current configuration.
    #  This event will fire when an agent who is waiting in that queue advances from it and begins an interaction, removing it from the queue
    AdvanceAgentFromQueueEvent<public>:listenable(agent) = external {}

    # Fired when the queue empties of all queued agents.
    #  The queue has to have at least one agent in it for this to fire.
    #  If BeginInteraction is called and a queue is not created, then this event will not be triggered.
    EmptyQueueEvent<public>:listenable(tuple()) = external {}

    # Enable this device.
    Enable<override>():void = external {}

    # Disable this device.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Maps to the user option 'Allow duplicate Player Entries'
    # If this is toggled while a queue exists then the queue will not be affected,
    # but any new additions to the queue will use the new behavior.
    # ie; if duplicate entries exist and this is set to true, the duplicate entries will not be removed
    # but any new duplicates will be rejected.
    var AllowDuplicatePlayerEntries<public>:logic = external {}

    # Maps to the 'Movement Speed' user option.
    # Determines how fast the meter moves across the interaction in percent per second.
    # Value is clamped between 1 and 400.
    # Any modifications to this event will take effect the next time an interaction is started.
    var MeterSpeed<public>:float = external {}

    # Maps to the 'Good Zone Size' user option.
    # Sets the good zone's size as a ratio of the total meter.
    # Value is clamped between 0 and 1.
    # Any modifications to this event will take effect the next time an interaction is started.
    var GoodZoneSize<public>:float = external {}

    # Maps to the 'Perfect Zone Size' user option.
    # Determines the perfect zone's size as a ratio of the good zone.
    # Value is clamped between 0 and 1.
    # Any modifications to this event will take effect the next time an interaction is started.
    var PerfectZoneSize<public>:float = external {}

    # Maps to the 'Success Target' user option.
    # Sets how many successful inputs are required for the minigame to complete.
    # Value is clamped between 0 and 5.
    # Any modifications to this event will take effect the next time an interaction is started.
    var SuccessTarget<public>:int = external {}

    # Maps to the 'Failure Limit' user option.
    # Determines how many times a bad input can be provided before failing the minigame.
    # Value is clamped between 0 and 5.
    # Any modifications to this event will take effect the next time an interaction is started.
    var FailureLimit<public>:int = external {}

    # Maps to the 'Interact Time Limit' user option.
    # Sets how long the player has to complete the interaction. Taking too long will result in failure.
    # Value is clamped between 0 and 120 seconds.
    # Any modifications to this event will take effect the next time an interaction is started.
    var InteractTimeLimit<public>:float = external {}

    # Maps to the 'Lock Out on Fail Time' user option.
    # If a bad input is provided, the interact will lock for the amount of time set. Set to 0 to disable this function.
    # Value must be greater than or equal to 0
    # Any modifications to this event will take effect the next time an interaction is started.
    var LockOutOnFailTime<public>:float = external {}

    # Maps to the user option 'Maximum Queued players'.
    # If queue size is changed while players are already queued, then entries will be removed from the list.
    # ie; if you have a queue of 10 agents and then adjust the size to 6, then 4 agents will be removed from the queue.
    # each of those agents will receive a AgentRemoveFromQueueEvent
    # Can only be set to values greater than or equal to 0
    var MaximumQueuedPlayers<public>:int = external {}

    # Maps to the user option for 'Synchronous Player Limit'.
    # If the queue is configured to be synchronous, this is the number of players that will interact at the same time
    # before moving onto the next batch of agents in the queue.
    # When modified, it will take effect on the next Interaction, and does not affect any active interaction.
    # Can only be set to values greater than or equal to 0
    var SynchronousPlayerLimit<public>:int = external {}

    # Maps to the user option for 'Next In Queue execution Delay'
    # Determines how much time to wait (0 being instant), before triggering the next interaction in the queue.
    # When modified will take effect after the current interaction is completed.
    # Can only be set to values greater than or equal to 0
    var NextInQueueExecutionDelay<public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PerfectInputTriggeredEvent` | `listenable(tuple(agent, float))` | PERFECTゾーンで入力したときに届く。人と、ゲージの位置（0.0〜1.0）を渡す。 |
| `GoodInputTriggeredEvent` | `listenable(tuple(agent, float))` | GOODゾーン（PERFECTゾーンを除く）で入力したときに届く。人と位置を渡す。 |
| `BadInputTriggeredEvent` | `listenable(tuple(agent, float))` | 範囲の外で入力したときに届く。人と位置を渡す。 |
| `InteractionStartedEvent` | `listenable(agent)` | 始まったときに届く。 |
| `InteractionSucceededEvent` | `listenable(agent)` | 成功で終わったときに届く。 |
| `InteractionFailedEvent` | `listenable(agent)` | 失敗で終わったときに届く。 |
| `InteractionCanceledEvent` | `listenable(agent)` | 途中で中断されたときに届く。 |
| `QueueAgentEvent` | `listenable(agent)` | 列に並んだときに届く。すぐに始まった人には届かない。 |
| `RemoveAgentFromQueueEvent` | `listenable(agent)` | 始まらないまま列から外れたときに届く。 |
| `AdvanceAgentFromQueueEvent` | `listenable(agent)` | 列から進んで始まったときに届く。 |
| `EmptyQueueEvent` | `listenable(tuple())` | 並んでいた人がいなくなり、列が空になったときに届く。 |
| `AllowDuplicatePlayerEntries` | `var logic` | 同じ人が列に2つ以上並べるかどうか。変えても、今の列はそのまま。 |
| `MeterSpeed` | `var float` | ゲージの速さ（1秒に進む割合、1〜400%）。 |
| `GoodZoneSize` | `var float` | GOODゾーンの広さ。ゲージ全体に対する割合（0〜1）。 |
| `PerfectZoneSize` | `var float` | PERFECTゾーンの広さ。GOODゾーンに対する割合（0〜1）。 |
| `SuccessTarget` | `var int` | 完了までに要る成功の回数（0〜5）。 |
| `FailureLimit` | `var int` | 失敗になるまでの、外れの回数（0〜5）。 |
| `InteractTimeLimit` | `var float` | 制限時間（0〜120秒）。過ぎると失敗。 |
| `LockOutOnFailTime` | `var float` | 外したときに、入力できなくなる秒数。`0`なら使わない。 |
| `MaximumQueuedPlayers` | `var int` | 列に並べる人数。減らすと、あふれた人は列から外れる。 |
| `SynchronousPlayerLimit` | `var int` | 列を同時に進める設定のとき、一度に遊べる人数。 |
| `NextInQueueExecutionDelay` | `var float` | 列の次の人が始まるまでの秒数。`0`ならすぐ。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `BeginInteraction` | 渡した人（または全員）のミニゲームを始める。 |
| `EndInteraction` | 進行中の回を中断する。列はそのまま。 |
| `RemoveFromQueue` | 列から外し、外した数を返す。`AllEntries`が`true`なら、同じ人の分をすべて外す。 |
| `ClearQueue` | 列を空にし、並んでいた人を返す。 |
| `GetQueue` | 列に並んでいる人を返す。 |
| `GetInteractingAgents` | いま遊んでいる人を返す。 |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。進行中の回は中断する。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する。 |

## 関連
- [操作のデバイス](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)
