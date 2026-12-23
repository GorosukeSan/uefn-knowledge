# race_checkpoint_device

> Summary: Used in tandem with `race_manager_device` to define the route players must traverse.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used in tandem with `race_manager_device` to define the route players must traverse.
race_checkpoint_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this checkpoint becomes the next checkpoint that `agent`s need to pass for the first time.
    # Sends the first `agent` who is now targeting this checkpoint.
    CheckpointBecomesCurrentForTheFirstTimeEvent<public>:listenable(agent) = external {}

    # Signaled when this checkpoint becomes the current checkpoint for `agent`.
    # Sends the `agent` who is now targeting this checkpoint.
    CheckpointBecomesCurrentEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` passes this checkpoint.
    # Sends the `agent` that passed this checkpoint.
    CheckpointCompletedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets this checkpoint as the current checkpoint for `Agent`. This only functions if `Agent` has not already passed this checkpoint.
    SetAsCurrentCheckpoint<public>(Agent:agent):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CheckpointBecomesCurrentForTheFirstTimeEvent` | `CheckpointBecomesCurrentForTheFirstTimeEvent<public>:listenable(agent) = external {}` | Signaled when this checkpoint becomes the next checkpoint that `agent`s need to pass for the first time. Sends the first `agent` who is now targeting this check |
| `CheckpointBecomesCurrentEvent` | `CheckpointBecomesCurrentEvent<public>:listenable(agent) = external {}` | Signaled when this checkpoint becomes the current checkpoint for `agent`. Sends the `agent` who is now targeting this checkpoint. |
| `CheckpointCompletedEvent` | `CheckpointCompletedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` passes this checkpoint. Sends the `agent` that passed this checkpoint. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [SetAsCurrentCheckpoint](SetAsCurrentCheckpoint.md) | Sets this checkpoint as the current checkpoint for `Agent`. This only functions if `Agent` has not already passed this c |

## Behavior in the editor
<!-- CHK:BEGIN -->
