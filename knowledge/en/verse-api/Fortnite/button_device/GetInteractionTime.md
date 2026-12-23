# button_device.GetInteractionTime

> Summary: Returns the duration of the interaction required to activate this device (in seconds).
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the duration of the interaction required to activate this device (in seconds).
GetInteractionTime<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back the default, a typical value and a negative value): `GetInteractionTime at default / after SetInteractionTime(2.5) / after (-1.0)` → `default=0.000000 set2.5=2.500000 setNeg=0.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスを作動させるのに必要な操作時間（秒）を返す。
getinteractiontime_example := class(creative_device):
    @editable
    Target:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetInteractionTime()
        Print("GetInteractionTime の値: {Value}")
```
