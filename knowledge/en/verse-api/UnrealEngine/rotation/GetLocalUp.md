# rotation.GetLocalUp

> Summary: Makes a unit `vector3` pointing in the local space *up* direction in world space coordinates. This is equivalent to: `RotateVector(Rotation, vector3{X:=0.0, Y:=0.0, Z:=1.0})`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a unit `vector3` pointing in the local space *up* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=0.0, Y:=0.0, Z:=1.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalUp<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetLocalUp(...)` on a value of `rotation`

## Specification
- For the identity rotation, it returns the axes as X = forward, Y = right, Z = up.
- Partially verified: editor record ((-1, 0, 0) at Pitch90, (0, 1, 0) at Roll90).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetLocalUp of Pitch90 / Roll90` → `pitch90=(X=-1.000000,Y=0.000000,Z=0.000000) roll90=(X=0.000000,Y=1.000000,Z=0.000000) identity=(X=0.000000,Y=0.000000,Z=1.000000)`

## Notes
- `/Verse.org/SpatialMath` version is [GetUpAxis](../../Verse/rotation/GetUpAxis.md). In `/Verse.org`, Left is positive; here, Right is positive, so the right direction corresponds to `-GetLeftAxis()`.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExGetLocalUp(R:rotation)<transacts>:vector3 =
    R.GetLocalUp()
```
