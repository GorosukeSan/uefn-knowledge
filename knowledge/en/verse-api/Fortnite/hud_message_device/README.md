# hud_message_device

> Summary: Used to show custom HUD messages to one or more `agent`s.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to show custom HUD messages to one or more `agent`s.
hud_message_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ShowMessageEvent` | `ShowMessageEvent<public>:listenable(agent) = external {}` | Called when a *Message* has been Shown on-screen. Returns an `Agent` if it was Shown on a specified `Agent`'s screen. |
| `HideMessageEvent` | `HideMessageEvent<public>:listenable(agent) = external {}` | Called when a *Message* has been Hidden on-screen. Returns an `Agent` if it was Hidden from a specified `Agent`'s screen. |
| `ClearAllMessagesEvent` | `ClearAllMessagesEvent<public>:listenable(agent) = external {}` | Called when all queued *Messages* from all players that are affected by this HUD Message Device have been cleared. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Show](Show.md) | Shows the currently set HUD *Message* on `Agent`s screen. Will replace any previously active message. Use this when the |
| [Hide](Hide.md) | Hides the HUD message. |
| [SetDisplayTime](SetDisplayTime.md) | Sets the time (in seconds) the HUD message will be displayed. `0.0` will display the HUD message persistently. |
| [GetDisplayTime](GetDisplayTime.md) | Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persiste |
| [SetText](SetText.md) | Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters. |
| [ClearAllMessages](ClearAllMessages.md) | Clears all queued *Messages* from all players that are affected by this HUD Message Device. |
