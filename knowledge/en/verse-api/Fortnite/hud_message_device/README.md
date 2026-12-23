# hud_message_device

> Summary: Used to show custom HUD messages to one or more `agent`s.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to show custom HUD messages to one or more `agent`s.
hud_message_device<public> := class<concrete><final>(creative_device_base):
    # Shows the currently set HUD *Message* on `Agent`s screen. Will replace any previously active message.
    # Use this when the device is setup to target specific `agent`s.
    Show<public>(Agent:agent):void = external {}

    # Shows the currently set *Message* HUD message on screen. Will replace any previously active message.
    Show<public>():void = external {}

    # Hides the HUD message.
    Hide<public>():void = external {}

    @available {MinUploadedAtFNVersion := 3100}
    # Hides the currently set HUD *Message* on `Agent`s screen.
    # Use this when the device is setup to target specific `agent`s.
    Hide<public>(Agent:agent):void = external {}

    # Displays a Custom message to a specific *Agent* that you define.Setting *DisplayTime* to `0.0` will display the HUD message persistently.If not defined, or less than `0.0` the message will show for the time set on the device.
    Show<public>(Agent:agent, Message:message, ?DisplayTime:float = external {}):void = external {}

    # Displays a Custom message that you define for all PlayersSetting *DisplayTime* to `0.0` will display the HUD message persistently.If not defined, or less than `0.0` the message will show for the time set on the device.
    Show<public>(Message:message, ?DisplayTime:float = external {}):void = external {}

    # Sets the time (in seconds) the HUD message will be displayed. `0.0` will display the HUD message persistently.
    SetDisplayTime<public>(Time:float):void = external {}

    # Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently.
    GetDisplayTime<public>()<transacts>:float = external {}

    # Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters.
    SetText<public>(Text:message):void = external {}

    # Clears all queued *Messages* from all players that are affected by this HUD Message Device.
    ClearAllMessages<public>():void = external {}

    # Called when a *Message* has been Shown on-screen. Returns an `Agent` if it was Shown on a specified `Agent`'s screen.
    ShowMessageEvent<public>:listenable(agent) = external {}

    # Called when a *Message* has been Hidden on-screen. Returns an `Agent` if it was Hidden from a specified `Agent`'s screen.
    HideMessageEvent<public>:listenable(agent) = external {}

    # Called when all queued *Messages* from all players that are affected by this HUD Message Device have been cleared.
    ClearAllMessagesEvent<public>:listenable(agent) = external {}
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

## Behavior in the editor
<!-- CHK:BEGIN -->
