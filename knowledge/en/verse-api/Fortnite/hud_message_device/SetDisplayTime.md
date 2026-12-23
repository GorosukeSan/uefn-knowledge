# hud_message_device.SetDisplayTime

> Summary: Sets the time (in seconds) the HUD message will be displayed. `0.0` will display the HUD message persistently.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the time (in seconds) the HUD message will be displayed. `0.0` will display the HUD message persistently.
SetDisplayTime<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back the default, a typical value and a negative value): `GetDisplayTime at default / after SetDisplayTime(4.0) / after (-2.0)` → `default=5.000000 set4=4.000000 setNeg=-1.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# HUDメッセージを表示する時間（秒）を設定する。`0.0`にすると表示し続ける。
setdisplaytime_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetDisplayTime(5.0)
```
