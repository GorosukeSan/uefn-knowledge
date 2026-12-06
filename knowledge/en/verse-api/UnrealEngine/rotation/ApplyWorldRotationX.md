# rotation.ApplyWorldRotationX

> Summary: Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +X axis to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +X axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationX<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ApplyWorldRotationX(...)` on a value of `rotation`

## Specification
- All angles are in **radians**. To convert from degrees, use `DegreesToRadians` ([../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)).
- `Q * D` (local) rotates around the current axes, and `D * Q` (world) rotates around the world axes.
- Partially verified (direction): editor record (added to Yaw 90: X → (0, 0, 1), Y → (-1, 0, 0)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add a world X axis of 90 degrees to Yaw90 and rotate X and Y` → `ypr=(90.000000,90.000000,0.000000) X->(X=0.000000,Y=0.000000,Z=1.000000) Y->(X=-1.000000,Y=0.000000,Z=0.000000)`

## Notes
- It uses a world axis, so it rotates around the same axis regardless of the current orientation. A positive angle is opposite to ApplyRoll (+Y → +Z).
- As of v43.12, `/Verse.org/SpatialMath` has no function with a name like `ApplyYaw`. Compose rotations with `operator'*'` ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)), and create them with `MakeRotationFromYawPitchRollDegrees` and others ([../../Verse/rotation/README.md](../../Verse/rotation/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExWorldX(R:rotation)<transacts>:rotation =
    R.ApplyWorldRotationX(DegreesToRadians(90.0))
```
