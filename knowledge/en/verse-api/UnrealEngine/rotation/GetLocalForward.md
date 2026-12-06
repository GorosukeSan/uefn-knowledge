# rotation.GetLocalForward

> Summary: Makes a unit `vector3` pointing in the local space *forward* direction in world space coordinates. This is equivalent to: `RotateVector(Rotation, vector3{X:=1.0, Y:=0.0, Z:=0.0})`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a unit `vector3` pointing in the local space *forward* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=1.0, Y:=0.0, Z:=0.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalForward<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetLocalForward(...)` on a value of `rotation`

## Specification
- For the identity rotation, it returns the axes as X = forward, Y = right, Z = up.
- Partially verified: editor record ((0, 1, 0) at Yaw90).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetLocalForward / Right / Up of Yaw90` → `fwd=(X=0.000000,Y=1.000000,Z=0.000000) right=(X=-1.000000,Y=0.000000,Z=0.000000) up=(X=0.000000,Y=0.000000,Z=1.000000)`

## Notes
- `/Verse.org/SpatialMath` version is [GetForwardAxis](../../Verse/rotation/GetForwardAxis.md). In `/Verse.org`, Left is positive; here, Right is positive, so the right direction corresponds to `-GetLeftAxis()`.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExGetLocalForward(R:rotation)<transacts>:vector3 =
    R.GetLocalForward()
```
