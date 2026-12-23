# SpatialMath.MakeRotationDegrees

> Summary: Degrees version of `MakeRotationRadians`
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `MakeRotationRadians`
MakeRotationDegrees<public>(Axis:vector3, Angle:float)<reads><predicts>:rotation = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
- The angle direction follows the right-hand rule: a positive angle around +Up turns Forward toward Left. UE's `FQuat` goes the opposite way, so the sign of the angle is flipped.
- The length of the axis does not affect the result (the same rotation for lengths from 1e-30 to 1e12). With an axis of length 0 (including -0.0), 0 × Inf makes the quaternion X, Y and Z NaN, and it does not fail.
- The angle is not wrapped at 360 degrees. Building with 360 degrees makes the quaternion -1 times the identity; the orientation is the same, but `= IdentityRotation()` is false and `GetAngleDegrees()` is 360.
- If the angle is NaN or Inf, the result is a NaN rotation. A large angle such as 1e30 gives a finite rotation.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate Forward by Up axis 90 degrees` → `fwd*rot={Forward = 0.000000, Left = 1.000000, Up = 0.000000} ypr=(-90.000000,0.000000,0.000000)`
- Verified (v44.00, in the editor; agrees with vectors calculated by hand with trigonometry): `Compare rotations made with the degree / radian and YPR / Euler versions with vectors calculated by hand with trigonometry` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## Notes
- The opposite direction to Yaw. `MakeRotationDegrees(Up, 90)` faces left, and `MakeRotationFromYawPitchRollDegrees(90, 0, 0)` faces right.

## Example
```verse
using { /Verse.org/SpatialMath }

TurnLeft90(V:vector3)<reads>:vector3 = V * MakeRotationDegrees(vector3{Left:=0.0, Up:=1.0, Forward:=0.0}, 90.0)
```
