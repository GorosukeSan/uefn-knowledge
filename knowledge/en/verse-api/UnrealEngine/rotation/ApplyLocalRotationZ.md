# rotation.ApplyLocalRotationZ

> Summary: Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyLocalRotationZ<public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ApplyLocalRotationZ(...)` on a value of `rotation`

## Specification
- All angles are in **radians**. To convert from degrees, use `DegreesToRadians` ([../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)).
- `Q * D` (local) rotates around the current axes, and `D * Q` (world) rotates around the world axes.
- Partially verified (direction): editor record (applying local Z 90 to Pitch 90 gives Y → (0, 0, -1)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate Y with Pitch90 plus a 90-degree local Z axis / a 90-degree world Z axis` → `pitch90+localZ90: Y->(X=-0.000000,Y=0.000000,Z=-1.000000) ypr=(90.000000,0.000000,90.000000) | pitch90+worldZ90: Y->(X=-1.000000,Y=0.000000,Z=0.000000)`

## Notes
- A function written in Verse (not native).
- As of v43.12, `/Verse.org/SpatialMath` has no function with a name like `ApplyYaw`. Compose rotations with `operator'*'` ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)), and create them with `MakeRotationFromYawPitchRollDegrees` and others ([../../Verse/rotation/README.md](../../Verse/rotation/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLocalZ(R:rotation)<transacts>:rotation =
    R.ApplyLocalRotationZ(DegreesToRadians(90.0))
```
