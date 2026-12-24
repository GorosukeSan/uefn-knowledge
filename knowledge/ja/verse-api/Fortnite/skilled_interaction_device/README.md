# skilled_interaction_device

> 要約: プレイヤーに特定の入力タイミングを要求するミニゲームを作るデバイス。0.0〜1.0 を動くスクラバーを使い、パーフェクト・グッド・バッドの入力や、開始・成功・失敗・キャンセルのイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PerfectInputTriggeredEvent` | `PerfectInputTriggeredEvent<public>:listenable(tuple(agent, float)) = external {}` | `agent` がパーフェクト入力をしたときに通知する。スクラバーが device の *Perfect Zone* 内にある間に入力するとパーフェクト入力になる。入力した `agent` と、`0.0` から `1.0` のメーターのスクラバーの `float` の位置を送る。 |
| `GoodInputTriggeredEvent` | `GoodInputTriggeredEvent<public>:listenable(tuple(agent, float)) = external {}` | `agent` がグッド入力をしたときに通知する。スクラバーが *Good Zone*（*Perfect Zone* を除く）内にある間に入力するとグッド入力になる。入力した `agent` と、`0.0` から `1.0` のメーターのスクラバーの `float` の位置を送る。 |
| `BadInputTriggeredEvent` | `BadInputTriggeredEvent<public>:listenable(tuple(agent, float)) = external {}` | `agent` がバッド入力をしたときに通知する。スクラバーが *Good Zone* の外にある間に入力するとバッド入力になる。入力した `agent` と、`0.0` から `1.0` のメーターのスクラバーの `float` の位置を送る。 |
| `InteractionStartedEvent` | `InteractionStartedEvent<public>:listenable(agent) = external {}` | `agent` がインタラクションを始めたときに通知する。入力は device とのインタラクションを始めた `agent`。 |
| `InteractionSucceededEvent` | `InteractionSucceededEvent<public>:listenable(agent) = external {}` | `agent` がインタラクションに成功したときに通知する。完了条件は device の設定による。device の *Success Target* に達したとき、または *Instant Success Perfect Behavior* を使っている場合はパーフェクト入力をしたときに完了する。 |
| `InteractionFailedEvent` | `InteractionFailedEvent<public>:listenable(agent) = external {}` | `agent` がインタラクションに失敗したときに通知する。失敗になる場合はいくつかあり、バッド入力の回数が *Failure Limit* に達したときや、*Interaction Time Limit* が設定されていて時間切れになったときなど。 |
| `InteractionCanceledEvent` | `InteractionCanceledEvent<public>:listenable(agent) = external {}` | インタラクションが中断されたときに通知する。中断される場合はいくつかあり、参加中の `agent` が脱落するかダウン状態になったとき、インタラクション中に *Deactivate* が呼ばれたとき、インタラクション中に *Disable* が呼ばれたとき。 |
| `QueueAgentEvent` | `QueueAgentEvent<public>:listenable(agent) = external {}` | `agent` がキューに入り、まだインタラクションを始めていないときに通知する。agent がキューを飛ばして直接インタラクションに入る場合、このイベントは発生しない。 |
| `RemoveAgentFromQueueEvent` | `RemoveAgentFromQueueEvent<public>:listenable(agent) = external {}` | `agent` がキューから取り除かれたときに通知する。起こる場合はいくつかあり、インタラクションに進まないまま agent が取り除かれたとき、agent がキューにいる間に `Disable` が呼ばれたとき、キューのサイズが縮められて agent が取り除かれたとき。 |
| `AdvanceAgentFromQueueEvent` | `AdvanceAgentFromQueueEvent<public>:listenable(agent) = external {}` | `agent` がキューからインタラクションに移ったときに通知する。現在の設定でインタラクションを始める空きがないときに BeginInteract が呼ばれると、agent はキューに入る。キューで待っていた agent がキューから進んでインタラクションを始め、キューから外れるとこのイベントが発生する。 |
| `EmptyQueueEvent` | `EmptyQueueEvent<public>:listenable(tuple()) = external {}` | キューにいた agent が全員いなくなって空になったときに発生する。発生するには、キューに 1 人以上の agent がいたことが必要。BeginInteraction が呼ばれてもキューが作られなければ、このイベントは発生しない。 |
| `AllowDuplicatePlayerEntries` | `var AllowDuplicatePlayerEntries<public>:logic = external {}` | ユーザーオプション 'Allow duplicate Player Entries' に対応する。キューがある状態で切り替えても既存のキューには影響せず、以後の追加から新しい挙動になる。たとえば重複した登録がある状態で true にすると、既存の重複は削除されないが、新しい重複は拒否される。 |
| `MeterSpeed` | `var MeterSpeed<public>:float = external {}` | ユーザーオプション 'Movement Speed' に対応し、メーターがインタラクション上を動く速さを 1 秒あたりの割合（%）で決める。値は 1 から 400 の範囲に収められる。変更は、次にインタラクションが始まるときに反映される。 |
| `GoodZoneSize` | `var GoodZoneSize<public>:float = external {}` | ユーザーオプション 'Good Zone Size' に対応し、グッドゾーンの大きさをメーター全体に対する比率で設定する。値は 0 から 1 の範囲に収められる。変更は、次にインタラクションが始まるときに反映される。 |
| `PerfectZoneSize` | `var PerfectZoneSize<public>:float = external {}` | ユーザーオプション 'Perfect Zone Size' に対応し、パーフェクトゾーンの大きさをグッドゾーンに対する比率で決める。値は 0 から 1 の範囲に収められる。変更は、次にインタラクションが始まるときに反映される。 |
| `SuccessTarget` | `var SuccessTarget<public>:int = external {}` | ユーザーオプション 'Success Target' に対応し、ミニゲームの完了に必要な成功入力の回数を設定する。値は 0 から 5 の範囲に収められる。変更は、次にインタラクションが始まるときに反映される。 |
| `FailureLimit` | `var FailureLimit<public>:int = external {}` | ユーザーオプション 'Failure Limit' に対応し、ミニゲームが失敗になるまでにバッド入力をできる回数を決める。値は 0 から 5 の範囲に収められる。変更は、次にインタラクションが始まるときに反映される。 |
| `InteractTimeLimit` | `var InteractTimeLimit<public>:float = external {}` | ユーザーオプション 'Interact Time Limit' に対応し、プレイヤーがインタラクションを完了するまでの制限時間を設定する。時間がかかりすぎると失敗になる。値は 0 から 120 秒の範囲に収められる。変更は、次にインタラクションが始まるときに反映される。 |
| `LockOutOnFailTime` | `var LockOutOnFailTime<public>:float = external {}` | ユーザーオプション 'Lock Out on Fail Time' に対応する。バッド入力をすると、設定した時間だけインタラクトがロックされる。0 にするとこの機能は無効。値は 0 以上であること。変更は、次にインタラクションが始まるときに反映される。 |
| `MaximumQueuedPlayers` | `var MaximumQueuedPlayers<public>:int = external {}` | ユーザーオプション 'Maximum Queued players' に対応する。プレイヤーがキューに入っている間にキューのサイズを変えると、一覧から登録が削除される。たとえば 10 人の agent のキューをサイズ 6 にすると 4 人がキューから削除され、それぞれが AgentRemoveFromQueueEvent を受け取る。0 以上の値だけを設定できる。 |
| `SynchronousPlayerLimit` | `var SynchronousPlayerLimit<public>:int = external {}` | ユーザーオプション 'Synchronous Player Limit' に対応する。キューが同期する設定の場合に、キュー内の次の組に移る前に同時にインタラクトするプレイヤーの人数。変更は次のインタラクションから反映され、進行中のインタラクションには影響しない。0 以上の値だけを設定できる。 |
| `NextInQueueExecutionDelay` | `var NextInQueueExecutionDelay<public>:float = external {}` | ユーザーオプション 'Next In Queue execution Delay' に対応し、キューの次のインタラクションを始めるまでの待ち時間（0 は即時）を決める。変更は、現在のインタラクションの完了後に反映される。0 以上の値だけを設定できる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [BeginInteraction](BeginInteraction.md) | 指定した `agent` のインタラクションを開始する。キューを使っていない場合、そのエージェントの進行中の他のインタラクションはキャンセルされる。`[]agent` を取るオーバーロードもある。失敗することがある（`<decides>`）。 |
| [EndInteraction](EndInteraction.md) | 指定した `agent` の進行中のインタラクションをキャンセルする。`[]agent` を取るオーバーロードもある。失敗することがある（`<decides>`）。 |
| [RemoveFromQueue](RemoveFromQueue.md) | 指定した `Agents` をキューから取り除き、取り除いた数を返す。`AllEntries` で、そのエージェントの全エントリを削除するかどうかを選ぶ。 |
| `ClearQueue` | キュー内のすべての `agent` を消去し、キューに残っていたプレイヤーの配列を返す。 |
| `GetQueue` | インタラクション待ちの `agent` のキューを返す。 |
| `GetInteractingAgents` | 現在インタラクション中の `agent` の配列を返す。 |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `IsEnabled` | オブジェクトが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。 |
