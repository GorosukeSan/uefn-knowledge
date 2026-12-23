# rotation.GetYawPitchRollDegrees

> Summary: Degrees version of `GetYawPitchRollRadians`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Degrees version of `GetYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollDegrees<native><public>()<reads><converges><predicts>:tuple(float, float, float)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)
- Extension function: call `X.GetYawPitchRollDegrees(...)` on a value of `rotation`

## Specification
- Same direction as [MakeRotationFromYawPitchRollDegrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) (Yaw is around the Down axis, Pitch around the Right axis; the signs are opposite to Euler's Up and Left).
- A rotation with Pitch above 90 degrees is returned in the form (Yaw+180, 180-Pitch, Roll+180).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetYawPitchRollDegrees() of YPR(30,20,10) / Yaw 200 / Identity (how the range is wrapped)` → `mix=(30.000000,20.000000,10.000000) yaw200=(-160.000000,0.000000,0.000000) identity=(0.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Read back Pitch 90 (gimbal lock) and Pitch 120` → `pitch90=(0.000000,90.000000,0.000000) pitch120=(180.000000,60.000000,-180.000000)`
- Partially verified (v44.00, in the editor): `Boundary inputs: make Yaw 179 / 180 / 181 / -181 / 540 and Roll ±200 and read back with GetYawPitchRollDegrees` → `yaw179=(179.000000,0.000000,0.000000) yaw180=(180.000000,0.000000,0.000000) yaw181=(-179.000000,0.000000,0.000000) yaw-181=(179.000000,0.000000,0.000000) yaw540=(180.000000,0.000000,0.000000) roll200=(0.000000,0.000000,-160.000000) roll-200=(0.000000,0.000000,160.000000)`
- Partially verified (v44.00, in the editor): `A different construction and round trip: 200 degrees made by stacking 100 degrees twice, the radians version (GetYawPitchRollRadians), and the distance from a rotation rebuilt with the values read` → `100x2 composed: ypr=(-160.000000,0.000000,0.000000) rebuiltDistance=0.000000 | radians twin (200deg): (-2.792527,0.000000,0.000000) | pitch120 readback (180.000000,60.000000,-180.000000) rebuiltDistance=0.000000`
- Verified (v44.00, in the editor; 2 ways: read back, and distance 0 from a rotation rebuilt from the read values)
- Verified (v44.00, in the editor; applying a rotation rebuilt from the read values to a vector matches): `Rebuild the rotation from the Euler and YPR values read back (degrees / radians), apply it to a vector and compare. IsFinite also with a NaN rotation` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## Notes
- Yaw and Roll are normalized to -180 to 180 (Yaw 200 becomes -160). Pitch 120 is returned as (Yaw 180, Pitch 60, Roll -180).
- Unlike reading back Euler ([GetEulerDegrees](GetEulerDegrees.md)), even at exactly Pitch ±90 degrees, recreating the rotation gives the same rotation.

## Example
```verse
using { /Verse.org/SpatialMath }

# 向いている方角（Yaw、-180〜180）
Heading(R:rotation)<reads>:float = R.GetYawPitchRollDegrees()(0)
```
