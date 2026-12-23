# SpatialMath.MakeShortestRotationBetween

> Summary: Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` two vectors of arbitrary length such that: `InitialVector * MakeShortestRotationBetween(InitialVector, FinalVector) = FinalVector` and `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngleRadians()` is as small as possible.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` two vectors of arbitrary length such that:
# `InitialVector * MakeShortestRotationBetween(InitialVector, FinalVector) = FinalVector` and
# `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngleRadians()` is as small as possible.
MakeShortestRotationBetween<native><public>(InitialVector:vector3, FinalVector:vector3)<reads><converges><predicts>:rotation
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates

## Specification
  - `NormAB = Sqrt(|A|² × |B|²)`, `W = NormAB + Dot(A, B)`.
  - With `W >= 1e-6 × NormAB`, it normalizes the quaternion (Cross(A, B), W) (the shortest rotation from A to B).
- The length does not affect the result (`Forward` → `Left × 5` is also 90 degrees).
- The range treated as opposite directions is "the two angles are within about 0.08 degrees of 180 degrees" (1 + cos θ < 1e-6). Within it, the rotation is exactly 180 degrees and is slightly off from FinalVector.
- The rotation-to-rotation version is not in the v43.12 digest.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate Forward by the shortest rotation from Forward → Left` → `result={Forward = -0.000000, Left = 1.000000, Up = 0.000000} angle=90.000000`
- Verified (v44.00, in the editor; the result of applying the rotation and the angle from ArcCos of the dot product): `Compare the result of applying the rotation between 2 oblique vectors, and its angle with the ArcCos of the dot product` → `vector=1 angle=1`

## Notes
- For the opposite direction, the rotation axis is fixed to one determined by the input direction (the opposite of Forward turns around the Up axis, and the opposite of Up turns around the Left axis). When flipping a character's orientation, an axis that turns it upside down may be chosen, so use `MakeRotationDegrees(axis, 180.0)` when you want to choose the axis.
- Passing a zero-length vector does not fail and gives the identity rotation. You cannot notice that the direction is undetermined, so check the length first if needed.
- The twist (rotation around the facing axis) is only minimized; there is no feature to align "up".

## Example
```verse
using { /Verse.org/SpatialMath }

# Dir の向きを Target の向きへ回す回転
AimAt(Dir:vector3, Target:vector3)<reads>:rotation = MakeShortestRotationBetween(Dir, Target)
```
