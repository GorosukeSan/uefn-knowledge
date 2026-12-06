# rotation.UnrotateBy

> Summary: Makes a `rotation` by composing the inverse of `RotationToRemove` from `InitialRotation`. such that InitialRotation = RotateBy(UnrotateBy(InitialRotation, RotationToRemove), RotationToRemove). This is equivalent to RotateBy(InitialRotation, InvertRotation(RotationToRemove))
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by composing the inverse of `RotationToRemove` from `InitialRotation`. such that InitialRotation = RotateBy(UnrotateBy(InitialRotation, RotationToRemove), RotationToRemove). This is equivalent to RotateBy(InitialRotation, InvertRotation(RotationToRemove))
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).UnrotateBy<native><public>(RotationToRemove:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.UnrotateBy(...)` on a value of `rotation`

## Specification
- `A.UnrotateBy(B)` = `A.RotateBy(B.Invert())`. Applies the inverse of B from the world side. `A.UnrotateBy(B).RotateBy(B)` = `A`.
- `<transacts>`.
- Partially verified: editor record (Yaw90.UnrotateBy(Yaw30) = Yaw 60, identity rotation.UnrotateBy(Pitch45) = Pitch -45).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Yaw90.UnrotateBy(Yaw30) / identity rotation.UnrotateBy(Pitch45)` → `yaw90-yaw30=(60.000000,0.000000,0.000000) id-pitch45=(0.000000,-45.000000,0.000000)`

## Notes
- As of v43.12, `/Verse.org/SpatialMath` has no `UnrotateBy`. Write it with `Invert` and `operator'*'` ([../../Verse/rotation/Invert.md](../../Verse/rotation/Invert.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExUnrotateBy(A:rotation, B:rotation)<transacts>:rotation =
    A.UnrotateBy(B)
```
