# popup_dialog_device

> Summary: Used to create HUD text boxes that give players information, and allows responses to be customized to player choices.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create HUD text boxes that give players information, and allows responses to be customized to player choices.
popup_dialog_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `RespondingButtonEvent` | `RespondingButtonEvent<public>:listenable(tuple(agent, int)) = external {}` | Signaled when *Button <Index>* on this device is pushed by an `agent`. Sends the `agent` that pushed the button. Sends the `int` index of the button that was cl |
| `ShownEvent` | `ShownEvent<public>:listenable(agent) = external {}` | Signaled when this device is shown to an `agent`. Sends the `agent` looking at the popup. |
| `DismissedEvent` | `DismissedEvent<public>:listenable(agent) = external {}` | Signaled when this device is dismissed by an `agent`. Sends the `agent` who dismissed the popup. |
| `TimeOutEvent` | `TimeOutEvent<public>:listenable(agent) = external {}` | Signaled when this device times out while an `agent` is looking at it. Sends the `agent` who was looking at the popup. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Show](Show.md) | Shows the popup to `Agent`. |
| [Hide](Hide.md) | Hides the popup from `Agent`. |
| [SetButtonCount](SetButtonCount.md) | Sets the number of buttons this popup has. Button Count is not updated on active Popups. |
| [GetButtonText](GetButtonText.md) | Returns the *Button Text* for this popup at a specified index. |
| [SetButtonText](SetButtonText.md) | Sets the *Button Text* for a button at a specific index on this popup. * `Text` should be no more than `24` characters. |
| [SetDescriptionText](SetDescriptionText.md) | Sets the *Description* text for this popup. `Text` should be no more than `350` characters. |
| [GetDescriptionText](GetDescriptionText.md) | Returns the *Description* text for this popup. |
| [SetTitleText](SetTitleText.md) | Sets the *Title* text for this popup. `Text` should be no more than `32` characters. |
| [GetTitleText](GetTitleText.md) | Returns the *Title* text for this popup. |
