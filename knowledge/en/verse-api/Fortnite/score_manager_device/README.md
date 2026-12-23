# score_manager_device

> Summary: Used to manipulate scores using in-experience triggers. If *Activating Team* is set to a specific team, then you should use the `agent` overloads of each function. The `agent`'s team will be used to determine if that `agent` is allowed to affect the state of the device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to manipulate scores using in-experience triggers. If *Activating Team* is set to a specific team, then you should use the `agent` overloads of each function. The `agent`'s team will be used to determine if that `agent` is allowed to affect the state of the device.
score_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the this device reaches its maximum number of triggers as defined by *Times Can Trigger*.
    # Sends the `agent` who last triggered the device.
    MaxTriggersEvent<public>:listenable(agent) = external {}

    # Signaled when the this device awards points to an `agent`.
    # Sends the `agent` who received the points.
    ScoreOutputEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>(Agent:agent):void = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>(Agent:agent):void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets this device to its original state.
    (/Fortnite.com/Devices/score_manager_device:)Reset<public>(Agent:agent):void = external {}

    # Resets this device to its original state.
    (/Fortnite.com/Devices/score_manager_device:)Reset<public>():void = external {}

    # Grant points to `Agent`.
    Activate<public>(Agent:agent):void = external {}

    # Grants points.
    Activate<public>():void = external {}

    # Increments the score quantity to be awarded by the next activation by `1`.
    Increment<public>(Agent:agent):void = external {}

    # Increments the score quantity to be awarded by the next activation by `1`.
    Increment<public>():void = external {}

    # Decrements the score quantity to be awarded by the next activation by `1`.
    Decrement<public>(Agent:agent):void = external {}

    # Decrements the score quantity to be awarded by the next activation by `1`.
    Decrement<public>():void = external {}

    # Sets the score to be awarded by the next activation to `Value`.
    SetScoreAward<public>(Value:int):void = external {}

    # Returns the score to be awarded by the next activation.
    GetScoreAward<public>()<transacts>:int = external {}

    # Sets the score to be awarded by the next activation to `Agent`'s current score.
    SetToAgentScore<public>(Agent:agent):void = external {}

    # Returns the current score for `Agent`.
    GetCurrentScore<public>(Agent:agent)<transacts>:int = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MaxTriggersEvent` | `MaxTriggersEvent<public>:listenable(agent) = external {}` | Signaled when the this device reaches its maximum number of triggers as defined by *Times Can Trigger*. Sends the `agent` who last triggered the device. |
| `ScoreOutputEvent` | `ScoreOutputEvent<public>:listenable(agent) = external {}` | Signaled when the this device awards points to an `agent`. Sends the `agent` who received the points. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets this device to its original state. |
| [Activate](Activate.md) | Grant points to `Agent`. |
| [Increment](Increment.md) | Increments the score quantity to be awarded by the next activation by `1`. |
| [Decrement](Decrement.md) | Decrements the score quantity to be awarded by the next activation by `1`. |
| [SetScoreAward](SetScoreAward.md) | Sets the score to be awarded by the next activation to `Value`. |
| [GetScoreAward](GetScoreAward.md) | Returns the score to be awarded by the next activation. |
| [SetToAgentScore](SetToAgentScore.md) | Sets the score to be awarded by the next activation to `Agent`'s current score. |
| [GetCurrentScore](GetCurrentScore.md) | Returns the current score for `Agent`. |

## Behavior in the editor
<!-- CHK:BEGIN -->
