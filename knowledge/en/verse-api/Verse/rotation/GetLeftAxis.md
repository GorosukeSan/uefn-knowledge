# rotation.GetLeftAxis

> Summary: Makes a unit `vector3` pointing in the *left* rotated direction. This is equivalent to: `vector3{Forward:=0.0, Left:=1.0, Up:=0.0} * Rotation`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes a unit `vector3` pointing in the *left* rotated direction.
# This is equivalent to: `vector3{Forward:=0.0, Left:=1.0, Up:=0.0} * Rotation`.
(Rotation:rotation).GetLeftAxis<public>()<reads><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.GetLeftAxis(...)` on a value of `rotation`

## Specification
- YPR directions: with Yaw 90 the Forward axis is -Left (right), with Pitch 90 the Forward axis is +Up, and with Roll 90 the Left axis is +Up.
- The three axes have the relationship `CrossProduct(GetForwardAxis(), GetLeftAxis()) = GetUpAxis()` (in UEFN).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetLeftAxis() of Identity / Yaw 90 / Roll 90` → `identity=(L=1.000000,U=0.000000,F=0.000000) yaw90=(L=0.000000,U=0.000000,F=1.000000) roll90=(L=0.000000,U=1.000000,F=0.000000)`
- Verified (v44.00, in the editor; matches the direction of applying the same rotation to a unit vector): `For a rotation R mixing Euler angles, compare the 3 axes with (unit vector * R). Also length and orthogonality` → `forward=1 left=1 up=1 dotFL=1 len=1`

## Example
```verse
using { /Verse.org/SpatialMath }

Axes(R:rotation)<reads>:[]vector3 = array{R.GetForwardAxis(), R.GetLeftAxis(), R.GetUpAxis()}
```
