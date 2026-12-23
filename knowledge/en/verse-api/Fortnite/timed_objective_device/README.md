# timed_objective_device

> Summary: Configures game modes where players can start or stop timers to advance gameplay objectives, such as Attack/Defend Bomb objectives.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Configures game modes where players can start or stop timers to advance gameplay objectives, such as Attack/Defend Bomb objectives.
timed_objective_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the objective begins.
    # Sends the `agent` that started the timer.
    BeganEvent<public>:listenable(agent) = external {}

    # Signaled when the objective ends.
    # Sends the `agent` that stopped the timer.
    EndedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is paused.
    # Sends the `agent` that paused the timer.
    PausedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is resumed.
    # Sends the `agent` that resumed the timer.
    ResumedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is restarted.
    # Sends the `agent` that restarted the timer.
    RestartedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is completed.
    # Sends the `agent` that started the timer or completed the timer by calling `Complete`.
    CompletedEvent<public>:listenable(agent) = external {}

    # Enables the objective for `Agent`.
    Enable<public>(Agent:agent):void = external {}

    # Disables the objective for `Agent`.
    Disable<public>(Agent:agent):void = external {}

    # Makes this device visible.
    Show<public>():void = external {}

    # Makes this device invisible.
    Hide<public>():void = external {}

    # Starts the objective with `Agent` acting as the user the interacted this device.
    Begin<public>(Agent:agent):void = external {}

    # Ends the objective with `Agent` acting as the user the interacted this device.
    End<public>(Agent:agent):void = external {}

    # Pauses the objective with `Agent` acting as the user the interacted this device.
    Pause<public>(Agent:agent):void = external {}

    # Resumes the objective with `Agent` acting as the user the interacted this device.
    Resume<public>(Agent:agent):void = external {}

    # Restarts the objective with `Agent` acting as the user the interacted this device.
    Restart<public>(Agent:agent):void = external {}

    # Completes the objective with `Agent` acting as the user the interacted this device.
    Complete<public>(Agent:agent):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BeganEvent` | `BeganEvent<public>:listenable(agent) = external {}` | Signaled when the objective begins. Sends the `agent` that started the timer. |
| `EndedEvent` | `EndedEvent<public>:listenable(agent) = external {}` | Signaled when the objective ends. Sends the `agent` that stopped the timer. |
| `PausedEvent` | `PausedEvent<public>:listenable(agent) = external {}` | Signaled when the objective is paused. Sends the `agent` that paused the timer. |
| `ResumedEvent` | `ResumedEvent<public>:listenable(agent) = external {}` | Signaled when the objective is resumed. Sends the `agent` that resumed the timer. |
| `RestartedEvent` | `RestartedEvent<public>:listenable(agent) = external {}` | Signaled when the objective is restarted. Sends the `agent` that restarted the timer. |
| `CompletedEvent` | `CompletedEvent<public>:listenable(agent) = external {}` | Signaled when the objective is completed. Sends the `agent` that started the timer or completed the timer by calling `Complete`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables the objective for `Agent`. |
| [Disable](Disable.md) | Disables the objective for `Agent`. |
| [Show](Show.md) | Makes this device visible. |
| [Hide](Hide.md) | Makes this device invisible. |
| [Begin](Begin.md) | Starts the objective with `Agent` acting as the user the interacted this device. |
| [End](End.md) | Ends the objective with `Agent` acting as the user the interacted this device. |
| [Pause](Pause.md) | Pauses the objective with `Agent` acting as the user the interacted this device. |
| [Resume](Resume.md) | Resumes the objective with `Agent` acting as the user the interacted this device. |
| [Restart](Restart.md) | Restarts the objective with `Agent` acting as the user the interacted this device. |
| [Complete](Complete.md) | Completes the objective with `Agent` acting as the user the interacted this device. |

## Behavior in the editor
<!-- CHK:BEGIN -->
