# race_manager_device

> Summary: Used with the `race_checkpoint_device` to create more advanced racing modes.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used with the `race_checkpoint_device` to create more advanced racing modes.
race_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the race begins.
    # Sends the `agent` that started the race.
    RaceBeganEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` finishes the race.
    # Sends the `agent` that finished the race.
    RaceCompletedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` completes their first lap.
    # Sends the `agent` that finished the lap.
    FirstLapCompletedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` completes a lap.
    # Sends the `agent` that finished the lap.
    LapCompletedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Begins the race.
    Begin<public>():void = external {}

    # Ends the race.
    End<public>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `RaceBeganEvent` | `RaceBeganEvent<public>:listenable(agent) = external {}` | Signaled when the race begins. Sends the `agent` that started the race. |
| `RaceCompletedEvent` | `RaceCompletedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` finishes the race. Sends the `agent` that finished the race. |
| `FirstLapCompletedEvent` | `FirstLapCompletedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` completes their first lap. Sends the `agent` that finished the lap. |
| `LapCompletedEvent` | `LapCompletedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` completes a lap. Sends the `agent` that finished the lap. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Begin](Begin.md) | Begins the race. |
| [End](End.md) | Ends the race. |

## Behavior in the editor
<!-- CHK:BEGIN -->
