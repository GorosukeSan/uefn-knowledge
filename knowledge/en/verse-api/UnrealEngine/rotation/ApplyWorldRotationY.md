# rotation.ApplyWorldRotationY

> Summary: Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Y axis to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationY<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ApplyWorldRotationY(...)` on a value of `rotation`

## Specification
- All angles are in **radians**. To convert from degrees, use `DegreesToRadians` ([../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)).
- `Q * D` (local) rotates around the current axes, and `D * Q` (world) rotates around the world axes.
- Partially verified (sign): the in-editor record shows X staying at (0, 1, 0) after Yaw 90 (it does not move because it is around the world Y axis), which is consistent with rotating around the world axis. Which way a positive angle turns (the sign) has not been checked.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate X with Yaw90 plus a 90-degree world Y / local Y` → `worldY:X->(X=0.000000,Y=1.000000,Z=-0.000000) localY:X->(X=0.000000,Y=0.000000,Z=-1.000000)`

## Notes
- A positive angle is opposite to ApplyPitch (+X → -Z, nose down).
- As of v43.12, `/Verse.org/SpatialMath` has no function with a name like `ApplyYaw`. Compose rotations with `operator'*'` ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)), and create them with `MakeRotationFromYawPitchRollDegrees` and others ([../../Verse/rotation/README.md](../../Verse/rotation/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExWorldY(R:rotation)<transacts>:rotation =
    R.ApplyWorldRotationY(DegreesToRadians(90.0))
```
