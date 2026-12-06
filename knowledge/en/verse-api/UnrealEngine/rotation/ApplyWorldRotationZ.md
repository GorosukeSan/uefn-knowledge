# rotation.ApplyWorldRotationZ

> Summary: Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Z axis to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationZ<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ApplyWorldRotationZ(...)` on a value of `rotation`

## Specification
- All angles are in **radians**. To convert from degrees, use `DegreesToRadians` ([../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)).
- `Q * D` (local) rotates around the current axes, and `D * Q` (world) rotates around the world axes.
- Partially verified (direction): editor record (applying world Z 90 to Pitch 90 gives Y → (-1, 0, 0)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add a world Z axis of 90 degrees to Pitch90 and rotate X` → `ypr=(90.000000,90.000000,0.000000) X->(X=0.000000,Y=0.000000,Z=1.000000)`

## Notes
- A positive angle gives +X → +Y (same direction as ApplyYaw). However the axis is the world +Z, so adding it to a tilted rotation gives a different result from ApplyYaw.
- As of v43.12, `/Verse.org/SpatialMath` has no function with a name like `ApplyYaw`. Compose rotations with `operator'*'` ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)), and create them with `MakeRotationFromYawPitchRollDegrees` and others ([../../Verse/rotation/README.md](../../Verse/rotation/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExWorldZ(R:rotation)<transacts>:rotation =
    R.ApplyWorldRotationZ(DegreesToRadians(90.0))
```
