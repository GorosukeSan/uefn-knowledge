# SpatialMath.MakeRotationFromYawPitchRollDegrees

> Summary: Degrees version of `MakeRotationFromYawPitchRollRadians`
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Degrees version of `MakeRotationFromYawPitchRollRadians`
MakeRotationFromYawPitchRollDegrees<native><public>(YawAngle:float, PitchAngle:float, RollAngle:float)<reads><converges><predicts>:rotation
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates

## Specification
- Direction (as in the digest description): Yaw is a right-hand rotation around the **Down axis** (+90 turns Forward to -Left, that is, turns right), Pitch is around the **Right axis** (+90 turns Forward to Up, that is, looks up), and Roll is around the Forward axis (+90 turns Left to Up).
- Order: Yaw → Pitch → Roll, applied around your own axes as they rotate. In terms of fixed axes, it is Roll → Pitch → Yaw. Written in Verse: `MakeRotationDegrees(Forward, R) * MakeRotationDegrees(Left, -P) * MakeRotationDegrees(Up, -Y)`.
- To read back, see [GetYawPitchRollDegrees](../rotation/GetYawPitchRollDegrees.md). Handling near Pitch ±90 is described there.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate Forward and Left by Yaw 90 (which way do they face)` → `fwd*rot={Forward = 0.000000, Left = -1.000000, Up = 0.000000} left*rot={Forward = 1.000000, Left = 0.000000, Up = 0.000000}`
- Verified (v44.00, in the editor; agrees with vectors calculated by hand with trigonometry): `Compare rotations made with the degree / radian and YPR / Euler versions with vectors calculated by hand with trigonometry` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## Notes
- The positive direction of Yaw is clockwise (clockwise seen from above). Opposite to `MakeRotationDegrees(Up, angle)` and Euler's Up.
- The positive direction of Pitch is the direction that looks up. It is the opposite of Euler's Left.

## Example
```verse
using { /Verse.org/SpatialMath }

# Yaw 90: 右を向く
FaceRight()<reads>:rotation = MakeRotationFromYawPitchRollDegrees(90.0, 0.0, 0.0)
```
