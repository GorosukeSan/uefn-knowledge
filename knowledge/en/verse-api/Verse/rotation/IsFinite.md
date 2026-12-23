# rotation.IsFinite

> Summary: Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
(Rotation:rotation).(/Verse.org/SpatialMath:)IsFinite<native><public>()<decides><converges><predicts>:rotation
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<converges>`: A pure computation that always terminates
- Extension function: call `X.IsFinite(...)` on a value of `rotation`

## Specification
- Main causes of a NaN rotation: calling [MakeRotationRadians](../SpatialMath/MakeRotationRadians.md) with an axis of length 0 or an axis containing Inf, or passing NaN or Inf as the angle.
- Even for a NaN rotation, `GetAxis()` may return -Forward and `GetAngleDegrees()` may return a finite value (0 or 90), so use this function to check.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IdentityRotation().IsFinite[]` → `ok`
- Verified (v44.00, in the editor; only the NaN rotation fails, and IsFinite of a vector it was applied to fails too): `Rebuild the rotation from the Euler and YPR values read back (degrees / radians), apply it to a vector and compare. IsFinite also with a NaN rotation` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## Example
```verse
using { /Verse.org/SpatialMath }

# 長さ 0 の軸などで NaN になったら作らない
MakeRotationSafe(Axis:vector3, Deg:float)<reads>:?rotation =
    if (R := MakeRotationDegrees(Axis, Deg).IsFinite[]) then option{R} else false
```
