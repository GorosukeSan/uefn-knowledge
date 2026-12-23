# SpatialMath.Slerp

> Summary: Used to perform spherical linear interpolation between `From` (when `Ratio = 0.0`) and `To` (when `Ratio = 1.0`). Expects `0.0 <= Ratio <= 1.0`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Used to perform spherical linear interpolation between `From` (when `Ratio = 0.0`) and `To` (when `Ratio = 1.0`). Expects `0.0 <= Ratio <= 1.0`.
Slerp<native><public>(InitialRotation:rotation, FinalRotation:rotation, Ratio:float)<reads><converges><predicts>:rotation
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates

## Specification
  - If the dot product of the two quaternions is negative, the sign of Final is flipped so that it goes through the **shorter side (shortest arc)**. Therefore interpolating from Identity to a 270-degree rotation goes in the -90-degree direction.
  - If the absolute value of the dot product (cos of the half angle) is below 0.9999, blend with `sin((1-t)ω)/sin ω` / `sin(tω)/sin ω`. If it is 0.9999 or more (the difference between the two is under about 1.62 degrees), blend linearly and normalize.
  - **Ratio is not clamped**. Outside 0 to 1, it gives a rotation that extends the same arc (extrapolation). When the difference is less than about 1.62 degrees it blends linearly, so the extrapolated angle is not proportional.
  - If Ratio is NaN, the quaternion becomes NaN, and normalization turns it into the identity rotation (it does not fail).
- The digest description says it "expects `0.0 <= Ratio <= 1.0`".

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Slerp(0.5) between 0 degrees and Up 90 degrees` → `angle=45.000000 axis={Forward = 0.000000, Left = 0.000000, Up = 1.000000}`
- Verified (v44.00, in the editor; a hand-calculated vector and the ratio of angular distances from both ends): `Compare the direction of Slerp(A, B, 0.25) with trigonometry by hand, and the ratio of angular distances from A and B` → `vector=1 fromA=1 toB=1`

## Notes
- Even when interpolating toward a "long side" rotation such as 270 degrees, it goes through the short side (-90 degrees). To turn the long way, split the angle and build it with `MakeRotationDegrees`.
- A Ratio outside 0 to 1 extrapolates. If you do not want extrapolation, pass it through `Clamp(T, 0.0, 1.0)`.
- For two rotations that differ by exactly 180 degrees, which way it goes is decided by the sign of the quaternion.

## Example
```verse
using { /Verse.org/SpatialMath }

# 比率を 0..1 に収めてから補間する
SafeSlerp(A:rotation, B:rotation, T:float)<reads>:rotation =
    Slerp(A, B, Clamp(T, 0.0, 1.0))
```
