# pulse_trigger_device.GetDamage

> Summary: Returns the damage to be applied to those hit by an active pulse. Clamped between `0 <= GetDamage <= 100000`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the damage to be applied to those hit by an active pulse. Clamped between `0 <= GetDamage <= 100000`.
GetDamage<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetDamage after SetDamage(0)` → `0.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getdamage_example := class(creative_device):
    @editable
    Device:pulse_trigger_device = pulse_trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("パルスのダメージ {Device.GetDamage()}")
```
