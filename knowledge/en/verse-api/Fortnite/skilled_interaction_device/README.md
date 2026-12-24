# skilled_interaction_device

> Summary: Shows a timing minigame in which the player stops a moving meter at the right spot.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for actions that should take more than a button press, such as picking a lock, repairing a generator or reeling in a fish. It reports not only success and failure, but also whether each input was perfect, good or bad.

## How to use it
Touching the door starts lock picking. Success removes the door and failure sets off an alarm.

(type-checked, v44.10)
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

The meter moves from 0.0 to 1.0. Inside the *Good Zone* there is a smaller *Perfect Zone*. The player finishes after `SuccessTarget` successful inputs, and fails after `FailureLimit` bad ones or when time runs out. *Success Target* is *None* by default, so set it to 1 or more if counting successes should end the interaction. *Perfect Input Behavior* is *Instant Success* by default, so one perfect input wins even before the target is reached. Change it to *No Special Behavior* to count every input the same way.

### It can end in three ways
The end arrives as `InteractionSucceededEvent`, `InteractionFailedEvent` or `InteractionCanceledEvent`. Being eliminated or downed, or the device being disabled, is a cancel and not a failure. If you add sounds or visuals at the start, clean them up in all three cases.

Depending on the settings, several players can play at once. When you wait for one player's result, check that the event sent that player.

### Changing the difficulty
The speed and zone sizes are variables that you can change from code. They apply from the next interaction.

```verse
# Faster and narrower for each level
SetDifficulty(Device:skilled_interaction_device, Level:int):void =
    set Device.MeterSpeed = 60.0 + 20.0 * Level
    set Device.GoodZoneSize = Max(0.1, 0.35 - 0.05 * Level)
```

`GoodZoneSize` is a ratio of the whole meter, while `PerfectZoneSize` is a ratio of the good zone. Shrinking the good zone therefore shrinks the perfect zone too.

### Making players queue
With `MaximumQueuedPlayers`, players who cannot start yet wait in a queue. *Queue Execution Type* in the Details panel sets how the queue moves on. If there is room they start at once. Otherwise `QueueAgentEvent` arrives, followed by `AdvanceAgentFromQueueEvent` when it is their turn.

`RemoveFromQueue` takes players out of the queue and `EndInteraction` stops those who are playing. Neither affects the other.

## Behavior and notes
- Without a queue, `BeginInteraction` cancels an interaction that the same player already has in progress.
- `BeginInteraction` and `EndInteraction` can fail, so call them in an `if` condition.
- `Disable` cancels active interactions and removes everyone from the queue.

## Declaration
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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PerfectInputTriggeredEvent` | `listenable(tuple(agent, float))` | Signaled on input within the *Perfect Zone*. Sends the `agent` and the meter position from `0.0` to `1.0`. |
| `GoodInputTriggeredEvent` | `listenable(tuple(agent, float))` | Signaled on input within the *Good Zone*, excluding the *Perfect Zone*. Sends the `agent` and the position. |
| `BadInputTriggeredEvent` | `listenable(tuple(agent, float))` | Signaled on input outside the *Good Zone*. Sends the `agent` and the position. |
| `InteractionStartedEvent` | `listenable(agent)` | Signaled when the `agent` starts an interaction. |
| `InteractionSucceededEvent` | `listenable(agent)` | Signaled when the `agent` succeeds, by reaching *Success Target* or by a perfect input with *Instant Success Perfect Behavior*. |
| `InteractionFailedEvent` | `listenable(agent)` | Signaled when the `agent` fails, by reaching *Failure Limit* or running out of time. |
| `InteractionCanceledEvent` | `listenable(agent)` | Signaled when the interaction is interrupted, for example because the `agent` was eliminated or the device was disabled. |
| `QueueAgentEvent` | `listenable(agent)` | Signaled when the `agent` is put into the queue. Skipped if they start at once. |
| `RemoveAgentFromQueueEvent` | `listenable(agent)` | Signaled when the `agent` is removed from the queue without starting. |
| `AdvanceAgentFromQueueEvent` | `listenable(agent)` | Signaled when the `agent` moves from the queue into an interaction. |
| `EmptyQueueEvent` | `listenable(tuple())` | Signaled when the queue empties. It must have had at least one `agent` in it. |
| `AllowDuplicatePlayerEntries` | `var logic` | Whether the same player can be in the queue more than once. Changing it does not affect entries already in the queue. |
| `MeterSpeed` | `var float` | How fast the meter moves, in percent per second, from `1` to `400`. |
| `GoodZoneSize` | `var float` | Size of the good zone as a ratio of the whole meter, from `0` to `1`. |
| `PerfectZoneSize` | `var float` | Size of the perfect zone as a ratio of the good zone, from `0` to `1`. |
| `SuccessTarget` | `var int` | How many successful inputs are required, from `0` to `5`. |
| `FailureLimit` | `var int` | How many bad inputs lead to failure, from `0` to `5`. |
| `InteractTimeLimit` | `var float` | Time limit in seconds, from `0` to `120`. Running out means failure. |
| `LockOutOnFailTime` | `var float` | Seconds the input is locked after a bad input. `0` disables this. |
| `MaximumQueuedPlayers` | `var int` | How many players can queue. Reducing it removes the players who no longer fit. |
| `SynchronousPlayerLimit` | `var int` | How many players interact at the same time when the queue is synchronous. |
| `NextInQueueExecutionDelay` | `var float` | Seconds before the next interaction in the queue starts. `0` is instant. |

## Functions
| Function | Description |
| --- | --- |
| `BeginInteraction` | Begins the interaction for the `agent` or `agent`s, or queues them if there is no room. |
| `EndInteraction` | Cancels the interaction in progress. The queue is not cleared. |
| `RemoveFromQueue` | Removes agents from the queue and returns how many were removed. `AllEntries` removes every entry of the same agent. |
| `ClearQueue` | Clears the queue and returns the players who were still in it. |
| `GetQueue` | Returns the agents waiting in the queue. |
| `GetInteractingAgents` | Returns the agents who are currently interacting. |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. Active interactions are cancelled. |
| `IsEnabled` | Succeeds if the device is enabled, fails if it's disabled. |

## Related
- [Interaction devices](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)
