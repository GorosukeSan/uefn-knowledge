# tracker_device

> Summary: Gives each player a goal such as "gather 3 herbs", shows the progress on the HUD and tells you when it is reached.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for quests and tasks that end after counting to a number. One device handles both the count and the display, so you do not need a UI. A device holds one title and one description, so place one per quest.

For numbers used by the scoreboard or win conditions, choose [stat_creator_device](../stat_creator_device/README.md) or [score_manager_device](../score_manager_device/README.md). To show everyone one current objective after another, see the UI-based [objective display](../../../uefn/06_Samples/ObjectiveHud.md).

## How to use it
Set the target and text, hand it out with `Assign`, advance it with `Increment`, and give the reward in `CompleteEvent`. This example is a repeatable request that counts eliminations.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hunt_request_device := class(creative_device):

    @editable
    AcceptButton:button_device = button_device{}

    @editable
    EliminationManager:elimination_manager_device = elimination_manager_device{}

    # Set Stat to Track to Events, and turn off Assign on Game Start
    # and Assign When Joining in Progress
    @editable
    Tracker:tracker_device = tracker_device{}

    @editable
    Reward:item_granter_device = item_granter_device{}

    @editable
    TargetCount:int = 5

    TitleText<localizes>:message = "Guard duty"
    DescriptionText<localizes>:message = "Defeat the enemies in the forest"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Tracker.SetTarget(TargetCount)
        Tracker.SetTitleText(TitleText)
        Tracker.SetDescriptionText(DescriptionText)
        set Subscriptions = array:
            AcceptButton.InteractedWithEvent.Subscribe(OnAccepted)
            EliminationManager.EliminationEvent.Subscribe(OnEliminated)
            Tracker.CompleteEvent.Subscribe(OnCompleted)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnAccepted(Agent:agent):void =
        # Pressing again during the request does not reset the count
        if (not Tracker.IsActive[Agent]):
            Tracker.Reset(Agent)
            Tracker.Assign(Agent)

    OnEliminated(MaybeEliminator:?agent):void =
        if (Eliminator := MaybeEliminator?):
            Tracker.Increment(Eliminator)

    OnCompleted(Agent:agent):void =
        Reward.GrantItem(Agent)
```

`Increment` does nothing for players who have not been assigned, so you do not need a branch for players who eliminate someone without taking the request.

When the target is reached, `CompleteEvent` arrives once and the tracker is removed from the player. The value stays at the target, so call `Reset` before `Assign` to let the player take it again. For a one-time request, check `HasReachedTarget` instead of calling `Reset`, and do not assign it.

### Removing and reassigning
`Remove` does not clear the value. Assigning again continues from where it was. When you switch from one tracker to another, wait with `Sleep(0.0)` between `Remove` and the next `Assign` to avoid showing both.

### Completing before the number is reached
`Complete` sends `CompleteEvent` and removes the tracker, but the value stays where it was and `HasReachedTarget` does not succeed (v44.00). Only the player you pass is affected; another assigned player kept the tracker. If you need to know later who completed it, record that when `CompleteEvent` arrives.

### Setting the value directly and reading by team
To advance five at once, read `GetValue(Agent)`, add to it and pass it to `SetValue`. Both functions have three forms: everyone, a team index and an `agent`.

Watch where the team index starts. In v44.00, the value of a player on the first team was returned by `GetValue(1)`, while `GetValue(0)` returned `0`.

Even with an `agent`, the value changes for the whole team when *Sharing* is *Team*, and for everyone when it is *All*.

### Keeping progress between visits
`Save`, `Load`, `LoadForAll` and `ClearPersistence` only work on a device whose *Use Persistence* is on.

## Behavior and notes
- With the default settings, everyone already had the tracker before `Assign` was called (v44.00). To hand it out as a request, turn off "Assign on Game Start" and "Assign When Joining in Progress" in the editor.
- "Stat to Track" counts eliminations by default. When you count with `Increment` as in the example, change it to "Events". Otherwise one elimination is counted twice, by the device and by the code.
- The amount changed by `Increment` and `Decrement` is set by *Amount to Change on Event* in the editor, which defaults to 1. `Decrement` at 0 stayed at 0 (v44.00).
- `SetTarget` accepts 0 to 10000. Values outside the range are clamped. A target of 0 does not complete at once. It means the tracker never completes.
- The title is limited to 32 characters and the description to 64. They show unless *Show on HUD* is *No*.

## Declaration
```verse
# Allows creation and HUD tracking of custom objectives for `agent`s to complete.
tracker_device<public> := class<concrete><final>(creative_device_base):
    # Resets the progress for `Agent` (and any `agent`s sharing progress).
    (/Fortnite.com/Devices/tracker_device:)Reset<public>(Agent:agent):void = external {}

    # Signaled when the tracked value reaches `GetTarget` for an `agent`.
    # Sends the `agent` that reached `GetTarget` for their tracked value.
    CompleteEvent<public>:listenable(agent) = external {}

    # Assigns the device to `Agent` (and any `agent`s sharing progress).
    Assign<public>(Agent:agent):void = external {}

    # Assigns this device to all valid `agent`s.
    AssignToAll<public>():void = external {}

    # Removes this device from `Agent` (and any `agent`s sharing progress).
    Remove<public>(Agent:agent):void = external {}

    # Removes this device from all valid `agent`s.
    RemoveFromAll<public>():void = external {}

    # The objective immediately completes.
    Complete<public>(Agent:agent):void = external {}

    # Increases the tracked value by *Amount to Change on Received Signal* for `Agent`.
    Increment<public>(Agent:agent):void = external {}

    # Decrease the tracked value by *Amount to Change on Received Signal* for `Agent`.
    Decrement<public>(Agent:agent):void = external {}

    # Increases the target value for `Agent` by 1.
    IncreaseTargetValue<public>(Agent:agent):void = external {}

    # Decreases the target value for `Agent` by 1.
    DecreaseTargetValue<public>(Agent:agent):void = external {}

    # Saves tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
    Save<public>(Agent:agent):void = external {}

    # Loads tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
    Load<public>(Agent:agent):void = external {}

    # Loads tracked progress for all valid `agent`s. Only valid if *Use Persistence* is set to *Use*.
    LoadForAll<public>():void = external {}

    # Clears tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
    ClearPersistence<public>(Agent:agent):void = external {}

    # Sets a description for the `tracker_device`, which is displayed if *Show on HUD* is enabled.
    # `Text` has a 64 character limit.
    SetDescriptionText<public>(Text:message):void = external {}

    # Sets the target value that must be achieved in order for `CompleteEvent` to trigger.
    # Clamped to `0 <= TargetValue <= 10000`.
    SetTarget<public>(TargetValue:int):void = external {}

    # Returns the target value that must be achieved in order for `CompleteEvent` to trigger.
    # Clamped to `0 <= GetTarget <= 10000`.
    GetTarget<public>()<transacts>:int = external {}

    # Sets the current tracked value for the device for all active players.
    SetValue<public>(Value:int):void = external {}

    # Sets the current tracked value for the device for the Team at the `TeamIndex`.
    # If *Sharing* is set to *Individual*, this will set the value for all team members.
    # If *Sharing* is set to *All*, this will set the value for all players.
    SetValue<public>(TeamIndex:int, Value:int):void = external {}

    # Sets the current tracked value for the device for a specific 'Agent'.
    # If *Sharing* is set to *Team*, this will set the value for their team.
    # If *Sharing* is set to *All*, this will set the value for everyone.
    SetValue<public>(Agent:agent, Value:int):void = external {}

    # Returns the current total tracked value for all players.
    GetValue<public>()<transacts>:int = external {}

    # Returns the current total tracked value for the team at `TeamIndex`.
    GetValue<public>(TeamIndex:int)<transacts>:int = external {}

    # Returns the current tracked value for `Agent`.
    GetValue<public>(Agent:agent)<transacts>:int = external {}

    # Sets the title for the `tracker_device`, which is displayed if *Show on HUD* is enabled.
    # `Text` has a 32 character limit.
    SetTitleText<public>(Text:message):void = external {}

    # Is true if `Agent` currently has the tracker active.
    IsActive<public>(Agent:agent)<transacts><decides>:void = external {}

    # Is true if `Agent` has reached the *TargetValue* for the tracker.
    HasReachedTarget<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that currently have this tracker active.
    GetActiveAgents<public>()<reads>:[]agent = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CompleteEvent` | `listenable(agent)` | Arrives when the value reaches the target or `Complete` is called. Sends the player. |

## Functions
| Function | Description |
| --- | --- |
| `Assign` | Assigns the tracker to a player and anyone sharing progress. |
| `AssignToAll` | Assigns the tracker to everyone. |
| `Remove` | Removes the tracker from a player. The value remains. |
| `RemoveFromAll` | Removes the tracker from everyone. The value remains. |
| `Reset` | Resets the progress of a player and anyone sharing progress. |
| `Increment` | Increases the value by the configured amount. |
| `Decrement` | Decreases the value by the configured amount. |
| `SetValue` | Sets the value for everyone, a team index or an `agent`. |
| `GetValue` | Returns the total for all players, or the value for a team index or an `agent`. |
| `SetTarget` | Sets the target (0 to 10000). |
| `GetTarget` | Returns the target. |
| `IncreaseTargetValue` | Increases the target for a player by 1. |
| `DecreaseTargetValue` | Decreases the target for a player by 1. |
| `Complete` | Completes the goal immediately, whatever the value is. |
| `HasReachedTarget` | Succeeds if the value has reached the target. |
| `IsActive` | Succeeds if the tracker is assigned to the player. |
| `GetActiveAgents` | Returns the players who have the tracker. |
| `SetTitleText` | Sets the title on the HUD (up to 32 characters). |
| `SetDescriptionText` | Sets the description on the HUD (up to 64 characters). |
| `Save` | Saves the progress of a player. |
| `Load` | Loads the progress of a player. |
| `LoadForAll` | Loads the progress of everyone. |
| `ClearPersistence` | Clears the saved progress of a player. |

## Related
- [Show one objective at a time](../../../uefn/06_Samples/ObjectiveHud.md)
