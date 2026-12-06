# score_manager_device

> Summary: Used to manipulate scores using in-experience triggers. If *Activating Team* is set to a specific team, then you should use the `agent` overloads of each function. The `agent`'s team will be used to determine if that `agent` is allowed to affect the state of the device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to manipulate scores using in-experience triggers. If *Activating Team* is set to a specific team, then you should use the `agent` overloads of each function. The `agent`'s team will be used to determine if that `agent` is allowed to affect the state of the device.
score_manager_device<public> := class<concrete><final>(creative_device_base):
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
