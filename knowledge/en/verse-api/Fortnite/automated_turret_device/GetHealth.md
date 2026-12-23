# automated_turret_device.GetHealth

> Summary: automated_turret_device.GetHealth
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
GetHealth<override>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetHealth` → `2000.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 今の体力を返す。
gethealth_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetHealth()
        Print("GetHealth の値: {Value}")
```
