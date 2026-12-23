# SpatialMath.MakeRotationRadians

> Summary: Makes a `rotation` from `Axis` and `Angle` in radians using a right-handed sign convention (e.g. a positive rotation around Up takes Forward to Left).
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `rotation` from `Axis` and `Angle` in radians using a right-handed sign convention (e.g. a positive rotation around Up takes Forward to Left).
MakeRotationRadians<native><public>(Axis:vector3, Angle:float)<reads><converges><predicts>:rotation
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
- The angle direction follows the right-hand rule: a positive angle around +Up turns Forward toward Left. UE's `FQuat` goes the opposite way, so the sign of the angle is flipped.
- The length of the axis does not affect the result (the same rotation for lengths from 1e-30 to 1e12). With an axis of length 0 (including -0.0), 0 × Inf makes the quaternion X, Y and Z NaN, and it does not fail.
- The angle is not wrapped at 360 degrees. Building with 360 degrees makes the quaternion -1 times the identity; the orientation is the same, but `= IdentityRotation()` is false and `GetAngleDegrees()` is 360.
- If the angle is NaN or Inf, the result is a NaN rotation. A large angle such as 1e30 gives a finite rotation.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Apply a +π/2 rotation around the Up axis to F / L / U (orientation convention)` → `F->(L=1.000000,U=0.000000,F=0.000000) L->(L=0.000000,U=0.000000,F=-1.000000) U->(L=0.000000,U=1.000000,F=0.000000)`
- Partially verified (v44.00, in the editor): `π/2 with an Up axis of length 5 and an axis of length 0` → `scaledAxis=(L=1.000000,U=0.000000,F=0.000000) zeroAxis=(L=NaN,U=NaN,F=NaN)`
- Partially verified (v44.00, in the editor): `A different API: the degrees version MakeRotationDegrees with an axis of length 0 (90 degrees) and with angle 0. Also look with IsFinite[] and GetAngleRadians` → `degrees wrapper zeroAxis 90deg: fwd*R=(L=NaN,U=NaN,F=NaN) notFinite angle=1.570796 | radians zeroAxis angle0: fwd*R=(L=NaN,U=NaN,F=NaN) notFinite`
- Partially verified (v44.00, in the editor): `Boundary inputs: make a π/2 rotation with an axis of length 1e-9 / 1e-30 / 1e12 / -0.0 and apply it to the forward vector (from where does it become NaN?)` → `axis 1e-9: (L=1.000000,U=0.000000,F=0.000000) | axis 1e-30: (L=1.000000,U=0.000000,F=0.000000) | axis 1e12: (L=1.000000,U=0.000000,F=0.000000) | axis(0,0,-0.0): (L=NaN,U=NaN,F=NaN)`
- Verified (v44.00, in the editor; 2 ways: the direction when applied to a vector, and the same behavior when made with the degree version)
- Verified (v44.00, in the editor; agrees with vectors calculated by hand with trigonometry): `Compare rotations made with the degree / radian and YPR / Euler versions with vectors calculated by hand with trigonometry` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## Notes
- Passing an axis of length 0 makes the rotation components NaN (it does not fail).
- When passing an axis that can have length 0 (such as the difference of two points), check the length first or check the built rotation with `IsFinite[]`.
- Adding up orientation angles is not wrapped even beyond 360 degrees. Compare with `AngularDistanceRadians`, not with `=`.

## Example
```verse
using { /Verse.org/SpatialMath }

# +Up まわり π/2: Forward が Left へ
QuarterTurnLeft()<reads>:rotation = MakeRotationRadians(vector3{Left:=0.0, Up:=1.0, Forward:=0.0}, PiFloat / 2.0)
```
