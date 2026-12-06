# rotation.ApplyLocalRotationY

> Summary: Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Y axis to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyLocalRotationY<public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ApplyLocalRotationY(...)` on a value of `rotation`

## Specification
- All angles are in **radians**. To convert from degrees, use `DegreesToRadians` ([../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)).
- `Q * D` (local) rotates around the current axes, and `D * Q` (world) rotates around the world axes.
- Partially verified (sign): in-editor record (X → (0, 0, -1) for local Y 90 on Yaw 90, Pitch = -90).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate X by Yaw90 with a local Y axis of 90 degrees / by the identity rotation with local Y 90 degrees` → `yaw90+localY90: X->(X=0.000000,Y=0.000000,Z=-1.000000) ypr=(90.000000,-90.000000,0.000000) | id+localY90: X->(X=0.000000,Y=0.000000,Z=-1.000000)`

## Notes
- **The sign is opposite to `ApplyPitch`**: `R.ApplyLocalRotationY(a)` is the same rotation as `R.ApplyPitch(-a)`. A positive angle pitches the nose down.
- As of v43.12, `/Verse.org/SpatialMath` has no function with a name like `ApplyYaw`. Compose rotations with `operator'*'` ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)), and create them with `MakeRotationFromYawPitchRollDegrees` and others ([../../Verse/rotation/README.md](../../Verse/rotation/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLocalY(R:rotation)<transacts>:rotation =
    R.ApplyLocalRotationY(DegreesToRadians(90.0))
```
