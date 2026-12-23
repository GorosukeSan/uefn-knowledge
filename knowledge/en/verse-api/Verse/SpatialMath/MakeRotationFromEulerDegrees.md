# SpatialMath.MakeRotationFromEulerDegrees

> Summary: Degrees version of `MakeRotationFromEulerRadians`
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `MakeRotationFromEulerRadians`
MakeRotationFromEulerDegrees<public>(LeftAxisAngle:float, UpAxisAngle:float, ForwardAxisAngle:float)<reads><predicts>:rotation = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
- That is, it applies **Left → Up → Forward, each around a fixed axis**. Written in Verse: `MakeRotationRadians(Left, L) * MakeRotationRadians(Up, U) * MakeRotationRadians(Forward, F)`.
- The positive direction of each axis follows the right-hand rule (same as `MakeRotationRadians`): +Left turns Forward downward (-Up), +Up turns Forward toward Left, and +Forward turns Left toward Up.
- The angle is not re-wound at 360 degrees (Up 360 degrees makes `= IdentityRotation()` false).
- To read it back, use [GetEulerRadians](../rotation/GetEulerRadians.md). When Up is exactly ±90 degrees, Left and Forward are lost on reading back.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate Forward by an Up axis 90 degrees (Euler)` → `fwd*rot={Forward = 0.000000, Left = 1.000000, Up = 0.000000} euler=(0.000000,90.000000,0.000000)`
- Verified (v44.00, in the editor; agrees with vectors calculated by hand with trigonometry): `Compare rotations made with the degree / radian and YPR / Euler versions with vectors calculated by hand with trigonometry` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## Notes
- A rotation with Up exactly ±90 degrees becomes (0, ±90, 0) when read back with [GetEulerDegrees](../rotation/GetEulerDegrees.md), and does not return to the original.

## Example
```verse
using { /Verse.org/SpatialMath }

# Up 軸まわり 90 度（左を向く）
FaceLeft()<reads>:rotation = MakeRotationFromEulerDegrees(0.0, 90.0, 0.0)
```
