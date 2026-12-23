# SpatialMath.MakeRotationFromEulerRadians

> Summary: Makes a `rotation` by applying a post-rotation of `LeftAxisAngle` followed by `UpAxisAngle` and then `ForwardAxisAngle `in that order. Right-handed convention (e.g. a positive rotation around Up takes +Forward to Left).
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `rotation` by applying a post-rotation of `LeftAxisAngle` followed by `UpAxisAngle` and then `ForwardAxisAngle `in that order. Right-handed convention (e.g. a positive rotation around Up takes +Forward to Left).
MakeRotationFromEulerRadians<native><public>(LeftAxisAngle:float, UpAxisAngle:float, ForwardAxisAngle:float)<reads><converges><predicts>:rotation
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
- That is, it applies **Left → Up → Forward, each around a fixed axis**. Written in Verse: `MakeRotationRadians(Left, L) * MakeRotationRadians(Up, U) * MakeRotationRadians(Forward, F)`.
- The positive direction of each axis follows the right-hand rule (same as `MakeRotationRadians`): +Left turns Forward downward (-Up), +Up turns Forward toward Left, and +Forward turns Left toward Up.
- The angle is not re-wound at 360 degrees (Up 360 degrees makes `= IdentityRotation()` false).
- To read it back, use [GetEulerRadians](../rotation/GetEulerRadians.md). When Up is exactly ±90 degrees, Left and Forward are lost on reading back.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Make the Left / Up / Forward axis angles π/2 each and apply to F / L / U` → `left=F->(L=0.000000,U=-1.000000,F=0.000000) L->(L=1.000000,U=0.000000,F=0.000000) U->(L=0.000000,U=0.000000,F=1.000000) | up=F->(L=1.000000,U=0.000000,F=0.000000) L->(L=0.000000,U=0.000000,F=-1.000000) U->(L=0.000000,U=1.000000,F=0.000000) | fwd=F->(L=0.000000,U=0.000000,F=1.000000) L->(L=0.000000,U=1.000000,F=0.000000) U->(L=-1.000000,U=0.000000,F=0.000000)`
- Partially verified (v44.00, in the editor): `Read Euler (0.3, 0.2, 0.1) with YawPitchRoll (degrees)` → `euler(0.3,0.2,0.1)->ypr=(-13.127186,-15.967726,5.841104)`
- Verified (v44.00, in the editor; agrees with vectors calculated by hand with trigonometry): `Compare rotations made with the degree / radian and YPR / Euler versions with vectors calculated by hand with trigonometry` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## Notes
- The order (Euler applies Left first, YPR applies Roll first) and the signs (Yaw and Pitch are opposite) both differ from Yaw/Pitch/Roll. Passing the same three numbers gives a different rotation.

## Example
```verse
using { /Verse.org/SpatialMath }

EulerRad()<reads>:rotation = MakeRotationFromEulerRadians(0.3, 0.2, 0.1)
```
