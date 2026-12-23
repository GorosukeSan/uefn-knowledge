# prop_mover_device.SetTargetSpeed

> Summary: Sets the speed (in meters per second) at which the prop will move to its destination.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the speed (in meters per second) at which the prop will move to its destination.
SetTargetSpeed<public>(Speed:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back a typical value and a negative value (negative becomes 0.25)): `Defaults of GetTargetDistance, GetTargetSpeed → SetTargetDistance(7.5), (-2) → SetTargetSpeed(3), (-1) → read back → restore` → `dist0=20.000000 set7.5=7.500000 setNeg=0.250000 speed0=5.000000 set3=3.000000 setNeg=0.250000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settargetspeed_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTargetSpeed(2.0)
```
