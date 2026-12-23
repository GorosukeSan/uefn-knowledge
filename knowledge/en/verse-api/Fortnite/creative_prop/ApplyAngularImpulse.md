# creative_prop.ApplyAngularImpulse

> Summary: Apply an angular impulse to a ‘creative_prop’ with units in Newton*meter*seconds. Will not do anything if physics is disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Apply an angular impulse to a ‘creative_prop’ with units in Newton*meter*seconds. Will not do anything if physics is disabled.
ApplyAngularImpulse<native><public>(AngularImpulse:(/Verse.org/SpatialMath:)vector3):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ApplyAngularImpulse(Up axis 500 × mass) → GetAngularVelocity → after it stops, ApplyTorque(Up axis 5000 × mass) every frame for 0.3 seconds` → `w0=(L=0.000000,U=0.000000,F=0.000000) afterImpulse=(L=0.000000,U=0.000000,F=0.000000) afterTorque=(L=0.000000,U=0.000000,F=0.000000)` — with physics disabled (physics not enabled in the island settings / this prop has no FortPhysicsComponent). As the digest says, "does nothing if physics is disabled": GetDynamic was still false after SetDynamic(true), and velocity, position and orientation did not change
<!-- CHK:BEGIN -->

## Notes
- No effect if physics is disabled

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# `creative_prop` に角力積（単位は N・m・s）を加える。物理が無効なら何も起こらない。
applyangularimpulse_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.ApplyAngularImpulse(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
