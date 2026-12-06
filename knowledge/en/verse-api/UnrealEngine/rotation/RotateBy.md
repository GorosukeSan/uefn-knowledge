# rotation.RotateBy

> Summary: Makes a `rotation` by composing `AdditionalRotation` to `InitialRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by composing `AdditionalRotation` to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).RotateBy<native><public>(AdditionalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.RotateBy(...)` on a value of `rotation`

## Specification
- Meaning: a rotation that applies **`InitialRotation` first, then `AdditionalRotation` around the world axes**. `A.RotateBy(B).RotateVector(V)` = `B.RotateVector(A.RotateVector(V))`.
- Partially verified (composition order): editor record (Yaw30.RotateBy(Yaw60) = Yaw 90) and (A.RotateBy(A.Invert()) = identity rotation). These are examples with the same axis, so the order for different axes is unverified.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Yaw30.RotateBy(Yaw60)、UnrotateBy、AngularDistance、Distance` → `rotateBy=(90.000000,0.000000,0.000000) unrotateBy=(30.000000,0.000000,0.000000) angDist=30.000000 dist=0.034074`

## Notes
- To add around local axes, use `ApplyYaw` / `ApplyPitch` / `ApplyRoll` or `ApplyLocalRotation*`. `RotateBy` interprets the added side in world space.
- In `/Verse.org/SpatialMath`: `operator'*'(PreRotation, PostRotation)` (digest description: applied in the order `v * PreRotation * PostRotation`). If the digest description is accurate, `A.RotateBy(B)` corresponds to `A * B` of `/Verse.org` (the quaternion is copied as it is by `FromRotation`), but this is unverified against the editor ([../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExRotateBy(A:rotation, B:rotation)<transacts>:rotation =
    A.RotateBy(B)
```
