# creative_prop.SetAngularVelocity

> Summary: Set a ‘creative_prop’s angular velocity in radians/seconds. Will not do anything if physics is disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set a ‘creative_prop’s angular velocity in radians/seconds. Will not do anything if physics is disabled.
SetAngularVelocity<native><public>(AngularVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetAngularVelocity(Up axis 3.0) → GetAngularVelocity after 0.05 seconds and the change of orientation` → `w=(L=0.000000,U=0.000000,F=0.000000) rot0={Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000} rot1={Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}` — with physics disabled (physics not enabled in the island settings / this prop has no FortPhysicsComponent). As the digest says, "does nothing if physics is disabled": GetDynamic was still false after SetDynamic(true), and velocity, position and orientation did not change
<!-- CHK:BEGIN -->

## Notes
- No effect if physics is disabled

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# `creative_prop` の角速度をラジアン/秒で設定する。物理が無効なら何も起こらない。
setangularvelocity_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.SetAngularVelocity(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
