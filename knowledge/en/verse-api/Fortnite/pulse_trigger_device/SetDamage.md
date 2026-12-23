# pulse_trigger_device.SetDamage

> Summary: Sets the damage to be applied to those hit by an active pulse. Clamped between `0 <= GetDamage <= 100000`. Pulse visuals will change to reflect whether the pulse causes damage or not.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the damage to be applied to those hit by an active pulse. Clamped between `0 <= GetDamage <= 100000`.
# Pulse visuals will change to reflect whether the pulse causes damage or not.
SetDamage<public>(Damage:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetDamage(5.0) → GetDamage → SetDamage(0.0)` → `before=0.000000 set5=5.000000 set0=0.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setdamage_example := class(creative_device):
    @editable
    Device:pulse_trigger_device = pulse_trigger_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetDamage(10.0)
```
