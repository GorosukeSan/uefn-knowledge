# hud_message_device.GetDisplayTime

> Summary: Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently.
GetDisplayTime<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back the default, a typical value and a negative value): `GetDisplayTime at default / after SetDisplayTime(4.0) / after (-2.0)` → `default=5.000000 set4=4.000000 setNeg=-1.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# HUDメッセージを表示する時間（秒）を返す。`0.0`は表示し続けることを意味する。
getdisplaytime_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetDisplayTime()
        Print("GetDisplayTime の値: {Value}")
```
