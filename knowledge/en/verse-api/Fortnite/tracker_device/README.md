# tracker_device

> Summary: Allows creation and HUD tracking of custom objectives for `agent`s to complete.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CompleteEvent` | `CompleteEvent<public>:listenable(agent) = external {}` | Signaled when the tracked value reaches `GetTarget` for an `agent`. Sends the `agent` that reached `GetTarget` for their tracked value. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Reset](Reset.md) | Resets the progress for `Agent` (and any `agent`s sharing progress). |
| [Assign](Assign.md) | Assigns the device to `Agent` (and any `agent`s sharing progress). |
| [AssignToAll](AssignToAll.md) | Assigns this device to all valid `agent`s. |
| [Remove](Remove.md) | Removes this device from `Agent` (and any `agent`s sharing progress). |
| [RemoveFromAll](RemoveFromAll.md) | Removes this device from all valid `agent`s. |
| [Complete](Complete.md) | The objective immediately completes. |
| [Increment](Increment.md) | Increases the tracked value by *Amount to Change on Received Signal* for `Agent`. |
| [Decrement](Decrement.md) | Decrease the tracked value by *Amount to Change on Received Signal* for `Agent`. |
| [IncreaseTargetValue](IncreaseTargetValue.md) | Increases the target value for `Agent` by 1. |
| [DecreaseTargetValue](DecreaseTargetValue.md) | Decreases the target value for `Agent` by 1. |
| [Save](Save.md) | Saves tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*. |
| [Load](Load.md) | Loads tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*. |
| [LoadForAll](LoadForAll.md) | Loads tracked progress for all valid `agent`s. Only valid if *Use Persistence* is set to *Use*. |
| [ClearPersistence](ClearPersistence.md) | Clears tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*. |
| [SetDescriptionText](SetDescriptionText.md) | Sets a description for the `tracker_device`, which is displayed if *Show on HUD* is enabled. `Text` has a 64 character l |
| [SetTarget](SetTarget.md) | Sets the target value that must be achieved in order for `CompleteEvent` to trigger. Clamped to `0 <= TargetValue <= 100 |
| [GetTarget](GetTarget.md) | Returns the target value that must be achieved in order for `CompleteEvent` to trigger. Clamped to `0 <= GetTarget <= 10 |
| [SetValue](SetValue.md) | Sets the current tracked value for the device for all active players. |
| [GetValue](GetValue.md) | Returns the current total tracked value for all players. |
| [SetTitleText](SetTitleText.md) | Sets the title for the `tracker_device`, which is displayed if *Show on HUD* is enabled. `Text` has a 32 character limit |
| [IsActive](IsActive.md) | Is true if `Agent` currently has the tracker active. |
| [HasReachedTarget](HasReachedTarget.md) | Is true if `Agent` has reached the *TargetValue* for the tracker. |
| [GetActiveAgents](GetActiveAgents.md) | Returns an array of agents that currently have this tracker active. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTarget / GetValue() / GetActiveAgents as placed` → `target=10 value=0 active=1`
<!-- CHK:BEGIN -->
