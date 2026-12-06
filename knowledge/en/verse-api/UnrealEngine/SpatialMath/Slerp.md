# SpatialMath.Slerp

> Summary: Used to perform spherical linear interpolation between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that `0.0 <= Parameter <= 1.0`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Used to perform spherical linear interpolation between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that `0.0 <= Parameter <= 1.0`.
(/UnrealEngine.com/Temporary/SpatialMath:)Slerp<native><public>(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, FinalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Parameter:float)<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Specification
- The value at 0.5 is partially verified (v43.12 editor record: 0 and Yaw 90 → Yaw 45).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `0.5 between 0 and Yaw90` → `ypr=(45.000000,0.000000,0.000000)`

## Notes
- [Slerp](../../Verse/SpatialMath/Slerp.md) in `/Verse.org/SpatialMath` does not fail with `<reads><converges>` (v43.12 digest). This one fails when out of range, so clamp with `Clamp` before passing, or prepare `else`.
- For vector interpolation, use [Lerp](Lerp.md) (it can extrapolate).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Blend(A:rotation, B:rotation, T:float)<transacts>:rotation =
    if (R := Slerp[A, B, Clamp(T, 0.0, 1.0)]) then R else A
```
