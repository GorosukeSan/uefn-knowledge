# SpatialMath.MakeRotationFromYawPitchRollRadians

> Summary: Makes a `rotation` by applying a pre-rotation of `YawAngle` followed by `PitchAngle` and then `RollAngle`, in that order: * *yaw* is right-handed rotation about the Down axis, * *pitch* is right-handed rotation about the Right axis, * *roll* is right-handed rotation about the Forward axis.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Makes a `rotation` by applying a pre-rotation of `YawAngle` followed by `PitchAngle` and then `RollAngle`, in that order:
# * *yaw* is right-handed rotation about the Down axis,
# * *pitch* is right-handed rotation about the Right axis,
# * *roll* is right-handed rotation about the Forward axis.
MakeRotationFromYawPitchRollRadians<public>(YawAngle:float, PitchAngle:float, RollAngle:float)<reads><predicts>:rotation = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
- Direction (as in the digest description): Yaw is a right-hand rotation around the **Down axis** (+90 turns Forward to -Left, that is, turns right), Pitch is around the **Right axis** (+90 turns Forward to Up, that is, looks up), and Roll is around the Forward axis (+90 turns Left to Up).
- Order: Yaw → Pitch → Roll, applied around your own axes as they rotate. In terms of fixed axes, it is Roll → Pitch → Yaw. Written in Verse: `MakeRotationDegrees(Forward, R) * MakeRotationDegrees(Left, -P) * MakeRotationDegrees(Up, -Y)`.
- To read back, see [GetYawPitchRollDegrees](../rotation/GetYawPitchRollDegrees.md). Handling near Pitch ±90 is described there.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Make Yaw / Pitch / Roll π/2 each and apply to F / L / U` → `yaw=F->(L=-1.000000,U=0.000000,F=0.000000) L->(L=0.000000,U=0.000000,F=1.000000) U->(L=0.000000,U=1.000000,F=0.000000) | pitch=F->(L=0.000000,U=1.000000,F=0.000000) L->(L=1.000000,U=0.000000,F=0.000000) U->(L=0.000000,U=0.000000,F=-1.000000) | roll=F->(L=0.000000,U=0.000000,F=1.000000) L->(L=0.000000,U=1.000000,F=0.000000) U->(L=-1.000000,U=0.000000,F=0.000000)`
- Partially verified (v44.00, in the editor): `Build with (π/6, π/9, π/18) and read back with GetYawPitchRollDegrees` → `ypr=(30.000000,20.000000,10.000000)`
- Verified (v44.00, in the editor; agrees with vectors calculated by hand with trigonometry): `Compare rotations made with the degree / radian and YPR / Euler versions with vectors calculated by hand with trigonometry` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## Example
```verse
using { /Verse.org/SpatialMath }

YPRRad()<reads>:rotation = MakeRotationFromYawPitchRollRadians(PiFloat / 2.0, 0.0, 0.0)
```
