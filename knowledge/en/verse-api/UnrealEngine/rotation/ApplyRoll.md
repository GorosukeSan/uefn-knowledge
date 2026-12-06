# rotation.ApplyRoll

> Summary: Makes a `rotation` by applying `RollClockwiseRadians` of right-handed rotation around the local +X axis to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by applying `RollClockwiseRadians` of right-handed rotation around the local +X axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyRoll<native><public>(RollClockwiseRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ApplyRoll(...)` on a value of `rotation`

## Specification
- Implementation: `InitialRotation.Quaternion * FQuat(ForwardVector, -RollClockwiseRadians)` (rotates around local +X with the sign reversed).
- All angles are in **radians**. To convert from degrees, use `DegreesToRadians` ([../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)).
- `Q * D` (local) rotates around the current axes, and `D * Q` (world) rotates around the world axes.
- Partially verified (direction): editor record (with Roll 45, Y → (0, 0.707, -0.707)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add Roll 45 degrees to the identity rotation, and the results of YawPitchRoll and rotating Y and Z` → `ypr=(0.000000,0.000000,45.000000) Y->(X=0.000000,Y=0.707107,Z=-0.707107) Z->(X=0.000000,Y=0.707107,Z=0.707107)`

## Notes
- With a positive angle, +Y (right) moves down (-Z). `ApplyWorldRotationX` goes the opposite way for positive angles.
- As of v43.12, `/Verse.org/SpatialMath` has no function with a name like `ApplyYaw`. Compose rotations with `operator'*'` ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)), and create them with `MakeRotationFromYawPitchRollDegrees` and others ([../../Verse/rotation/README.md](../../Verse/rotation/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExRoll(R:rotation)<transacts>:rotation =
    R.ApplyRoll(DegreesToRadians(45.0))
```
