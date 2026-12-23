# SpatialMath.IdentityRotation

> Summary: Makes the identity `rotation`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes the identity `rotation`.
IdentityRotation<native><public>()<converges><predicts>:rotation
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Specification
- `GetAxis()` is -Forward, `GetAngleDegrees()` is 0, and `GetYawPitchRollDegrees()` is (0, 0, 0).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `String and YPR of IdentityRotation()` → `{Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000} ypr=(0.000000,0.000000,0.000000)`
- Verified (v44.00, in the editor; agrees with hand calculations such as the formula D - 2(D·N)N): `Compare ReflectVector with D - 2(D·N)N. Angle and vector of the identity rotation; -V and 0 - V` → `reflect=1 identity vector=1 angle=1 neg=1`

## Notes
- The axis of the identity rotation is -Forward (opposite to the +Forward in the digest description of `GetAxis`).
- Judging "is identity" with `=` gives false for a rotation turned 360 degrees, for example. Check whether `AngularDistanceDegrees(IdentityRotation(), R)` is small instead.

## Example
```verse
using { /Verse.org/SpatialMath }

# 効果指定子なしでも呼べる
Ident():rotation = IdentityRotation()
```
