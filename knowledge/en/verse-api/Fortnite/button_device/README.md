# button_device

> Summary: Used to create a button which can trigger other devices when an agent interacts with it.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create a button which can trigger other devices when an agent interacts with it.
button_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `InteractedWithEvent` | `InteractedWithEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` successfully interacts with the button for `GetInteractionTime` seconds. Sends the `agent` that interacted with the button. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [SetInteractionText](SetInteractionText.md) | Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` character |
| [SetInteractionTime](SetInteractionTime.md) | Sets the duration of the interaction required to activate this device (in seconds). |
| [GetInteractionTime](GetInteractionTime.md) | Returns the duration of the interaction required to activate this device (in seconds). |
| [SetMaxTriggerCount](SetMaxTriggerCount.md) | Sets the maximum amount of times this button can be interacted with before it will be disabled. * `MaxCount` must be bet |
| [GetMaxTriggerCount](GetMaxTriggerCount.md) | Returns the maximum amount of times this button can be interacted with before it will be disabled. * `GetTriggerMaxCount |
| [GetTriggerCountRemaining](GetTriggerCountRemaining.md) | Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if |
