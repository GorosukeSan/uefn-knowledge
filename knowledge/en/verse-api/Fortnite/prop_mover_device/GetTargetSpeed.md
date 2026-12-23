# prop_mover_device.GetTargetSpeed

> Summary: Returns the speed (in meters per second) at which the prop mover will move the prop to its destination.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the speed (in meters per second) at which the prop mover will move the prop to its destination.
GetTargetSpeed<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back a typical value and a negative value (negative becomes 0.25)): `Defaults of GetTargetDistance, GetTargetSpeed → SetTargetDistance(7.5), (-2) → SetTargetSpeed(3), (-1) → read back → restore` → `dist0=20.000000 set7.5=7.500000 setNeg=0.250000 speed0=5.000000 set3=3.000000 setNeg=0.250000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettargetspeed_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        Print("移動速度 {Device.GetTargetSpeed()} m/s")
```
