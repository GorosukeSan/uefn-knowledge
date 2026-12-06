# rotation.ApplyPitch

> Summary: Makes a `rotation` by applying `PitchUpRadians` of right-handed rotation around the local +Y axis to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by applying `PitchUpRadians` of right-handed rotation around the local +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyPitch<native><public>(PitchUpRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ApplyPitch(...)` on a value of `rotation`

## Specification
- All angles are in **radians**. To convert from degrees, use `DegreesToRadians` ([../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)).
- `Q * D` (local) rotates around the current axes, and `D * Q` (world) rotates around the world axes.
- Partially verified (direction): editor record (applying Pitch 30 twice gives X → (0.5, 0, 0.866)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add Pitch 30 degrees twice to the identity rotation and read YawPitchRoll` → `once=(0.000000,30.000000,0.000000) twice=(0.000000,60.000000,0.000000) X->(X=0.500000,Y=0.000000,Z=0.866025)`

## Notes
- A positive angle pitches the nose up (+X → +Z). `ApplyLocalRotationY` and `ApplyWorldRotationY` go the opposite way for a positive angle (nose down).
- As of v43.12, `/Verse.org/SpatialMath` has no function with a name like `ApplyYaw`. Compose rotations with `operator'*'` ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)), and create them with `MakeRotationFromYawPitchRollDegrees` and others ([../../Verse/rotation/README.md](../../Verse/rotation/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExPitch(R:rotation)<transacts>:rotation =
    R.ApplyPitch(DegreesToRadians(30.0))
```
