# hud_message_device.Show

> Summary: Shows the currently set HUD *Message* on `Agent`s screen. Will replace any previously active message. Use this when the device is setup to target specific `agent`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Shows the currently set HUD *Message* on `Agent`s screen. Will replace any previously active message.
# Use this when the device is setup to target specific `agent`s.
Show<public>(Agent:agent):void = external {}

# Shows the currently set *Message* HUD message on screen. Will replace any previously active message.
Show<public>():void = external {}

# Displays a Custom message to a specific *Agent* that you define.Setting *DisplayTime* to `0.0` will display the HUD message persistently.If not defined, or less than `0.0` the message will show for the time set on the device.
Show<public>(Agent:agent, Message:message, ?DisplayTime:float = external {}):void = external {}

# Displays a Custom message that you define for all PlayersSetting *DisplayTime* to `0.0` will display the HUD message persistently.If not defined, or less than `0.0` the message will show for the time set on the device.
Show<public>(Message:message, ?DisplayTime:float = external {}):void = external {}
```

- Overloads: 4

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetDisplayTime(2) → Show(text, 1 second) → Hide → ClearAllMessages` → `displayTime=2.000000 (Show/Hide/Clear no error)`
- Partially verified (v44.00, in the editor): `SetText → Show(player) → 0.5 seconds → Hide → ClearAllMessages` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# HUD メッセージを出す（Message を渡すとその文で出す）。
show_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Show(Agent)
```
