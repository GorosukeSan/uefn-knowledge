# hud_message_device

> Summary: Shows a short message on screen, to everyone or to one player. The text and the display time can change on every call.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for quick one- or two-line notices such as "Not enough coins" or "Starting in 3". It is not suited to screens with buttons or health bars. For those, build a UI in Verse ([show each player their score on screen](../../../uefn/06_Samples/ScoreHud.md)).

## How to use it
If the text is fixed, write it in the Details panel and call `Show(Agent)`. To include numbers or names, use the `Show` overloads that take a `message`.

This example shows a warning only while a player is inside an area.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

area_warning_device := class(creative_device):

    @editable
    DangerArea:volume_device = volume_device{}

    @editable
    WarningMessage:hud_message_device = hud_message_device{}

    WarningText<localizes>(Target:agent):message = "{Target}, danger ahead"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            DangerArea.AgentEntersEvent.Subscribe(OnEntered)
            DangerArea.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        # 0.0 keeps the message until Hide is called
        WarningMessage.Show(Agent, WarningText(Agent), ?DisplayTime := 0.0)

    OnExited(Agent:agent):void =
        WarningMessage.Hide(Agent)
```

`?DisplayTime := 0.0` means "keep showing until hidden". Use it when your code decides the end, such as while a player is in an area or while a match is being prepared, and pair it with `Hide`. The exit event of [volume_device](../volume_device/README.md) may not arrive when a player leaves the game or teleports, so if a leftover message would be a problem, show it again with a short time instead. For passing notices such as "item obtained", pass 2 or 3 seconds and the message disappears by itself.

### Putting changing values in the text
`Show` takes only a `message`, not a `string`. Write a function with `<localizes>` and use its parameters inside the text. Pass an `agent` as a parameter and the player's name is shown ([UI text and localization](../../../uefn/03_UI_Presentation/UITextLocalization.md)).

### Setting the text first
You can also store a text with `SetText` and show it later with `Show()`. The device holds only one text, though. If players should see different texts, pass the `message` each time so they do not get mixed up.

## Behavior and notes
- A new message on the same device replaces the previous one. That suits a countdown. For things that should be visible together, such as a timer and a hint, place separate devices.
- If only one of two devices shows its message, check *Layer* in the Details panel. Devices with the same number show only one message at a time.
- Without a display time, the time set on the device is used. The default was 5 seconds (v44.00). `SetDisplayTime` affects every later message for everyone. To change it for one message, pass `?DisplayTime`.
- A text set with `SetText` is limited to 150 characters and anything longer is cut off.
- `ShowMessageEvent` and `HideMessageEvent` report with an `agent` when a message appeared or disappeared.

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
| Field | Type | Description |
| --- | --- | --- |
| `ShowMessageEvent` | `listenable(agent)` | Called when a *Message* has been Shown on-screen. Returns an `Agent` if it was Shown on a specified `Agent`'s screen. |
| `HideMessageEvent` | `listenable(agent)` | Called when a *Message* has been Hidden on-screen. Returns an `Agent` if it was Hidden from a specified `Agent`'s screen. |
| `ClearAllMessagesEvent` | `listenable(agent)` | Called when all queued *Messages* from all players that are affected by this HUD Message Device have been cleared. |

## Functions
| Function | Description |
| --- | --- |
| `Show` | Shows a message. Pass an `Agent` for one player only, a `Message` for your own text, and `?DisplayTime` for the number of seconds. |
| `Hide` | Hides the message. Pass an `Agent` to hide it only on that player's screen. |
| `SetDisplayTime` | Sets the time (in seconds) the HUD message will be displayed. `0.0` will display the HUD message persistently. |
| `GetDisplayTime` | Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently. |
| `SetText` | Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters. |
| `ClearAllMessages` | Clears all queued *Messages* from all players that are affected by this HUD Message Device. |

## Related
- [Switch cleanly between waiting, playing and result](../../../uefn/06_Samples/StateMachine.md)
