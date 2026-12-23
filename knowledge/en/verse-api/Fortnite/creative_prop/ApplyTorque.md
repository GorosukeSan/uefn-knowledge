# creative_prop.ApplyTorque

> Summary: Apply a torque to a ‘creative_prop’ with units in Newton*meters. Will not do anything if physics is disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Apply a torque to a ‘creative_prop’ with units in Newton*meters. Will not do anything if physics is disabled.
ApplyTorque<native><public>(Torque:(/Verse.org/SpatialMath:)vector3):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `ApplyAngularImpulse(Up axis 500 × mass) → GetAngularVelocity → after it stops, ApplyTorque(Up axis 5000 × mass) every frame for 0.3 seconds` → `w0=(L=0.000000,U=0.000000,F=0.000000) afterImpulse=(L=0.000000,U=0.000000,F=0.000000) afterTorque=(L=0.000000,U=0.000000,F=0.000000)`

## Notes
- No effect if physics is disabled

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# `creative_prop` にトルク（単位は N・m）を加える。物理が無効なら何も起こらない。
applytorque_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.ApplyTorque(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
