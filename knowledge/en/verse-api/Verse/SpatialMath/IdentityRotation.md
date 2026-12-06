# SpatialMath.IdentityRotation

> Summary: Makes the identity `rotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes the identity `rotation`.
IdentityRotation<native><public>()<converges>:rotation
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Specification
- `GetAxis()` is -Forward, `GetAngleDegrees()` is 0, and `GetYawPitchRollDegrees()` is (0, 0, 0).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `String and YPR of IdentityRotation()` → `{Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000} ypr=(0.000000,0.000000,0.000000)`

## Notes
- The axis of the identity rotation is -Forward (opposite to the +Forward in the digest description of `GetAxis`).
- Judging "is identity" with `=` gives false for a rotation turned 360 degrees, for example. Check whether `AngularDistanceDegrees(IdentityRotation(), R)` is small instead.

## Example
```verse
using { /Verse.org/SpatialMath }

# 効果指定子なしでも呼べる
Ident():rotation = IdentityRotation()
```
