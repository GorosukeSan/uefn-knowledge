# rotation.ApplyYaw

> Summary: Makes a `rotation` by applying `YawRightRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by applying `YawRightRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyYaw<native><public>(YawRightRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ApplyYaw(...)` on a value of `rotation`

## Specification
- Implementation: `InitialRotation.Quaternion * FQuat(UpVector, YawRightRadians)` (around local +Z).
- All angles are in **radians**. To convert from degrees, use `DegreesToRadians` ([../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)).
- `Q * D` (local) rotates around the current axes, and `D * Q` (world) rotates around the world axes.
- Partially verified (direction): in-editor record (X → (0, 1, 0) at Yaw 90).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add Yaw/Pitch/Roll 90 degrees to the identity rotation and rotate the axes` → `yaw90:X->(X=0.000000,Y=1.000000,Z=0.000000) pitch90:X->(X=0.000000,Y=0.000000,Z=1.000000) roll90:Y->(X=0.000000,Y=0.000000,Z=-1.000000)`

## Notes
- With a positive angle it faces right (+Y). Same direction as `MakeRotation(Z axis, a)`.
- As of v43.12, `/Verse.org/SpatialMath` has no function with a name like `ApplyYaw`. Compose rotations with `operator'*'` ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)), and create them with `MakeRotationFromYawPitchRollDegrees` and others ([../../Verse/rotation/README.md](../../Verse/rotation/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExYaw(R:rotation)<transacts>:rotation =
    R.ApplyYaw(DegreesToRadians(90.0))
```
