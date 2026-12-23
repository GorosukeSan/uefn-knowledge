# rotation.GetEulerRadians

> Summary: Makes a `tuple(float, float, float)` with three elements: * *left axis* `rotation` in radians * *up axis* of `rotation` in radians * *forward axis* of `rotation` in radians using the conventions of `MakeRotationEulerRadians`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `tuple(float, float, float)` with three elements:
# * *left axis* `rotation` in radians
# * *up axis* of `rotation` in radians
# * *forward axis* of `rotation` in radians
# using the conventions of `MakeRotationEulerRadians`.
(Rotation:rotation).GetEulerRadians<native><public>()<reads><converges><predicts>:tuple(float, float, float)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)
- Extension function: call `X.GetEulerRadians(...)` on a value of `rotation`

## Specification
  - Left = `Atan2(2(YZ+WX), W²-X²+Y²-Z²)` (-π to π)
  - Up = `-Asin(-2(XY-WZ))` (-π/2 to π/2)
  - Forward = `-Atan2(2(XZ+WY), W²+X²-Y²-Z²)` (-π to π)
- The inverse of [MakeRotationFromEulerRadians](../SpatialMath/MakeRotationFromEulerRadians.md) (angles applied around fixed axes in the order Left → Up → Forward).
- **There is no gimbal lock handling**. When Up is exactly ±90 degrees, the formulas for Left and Forward approach 0/0, and both return 0. It does not return to the original rotation (when rebuilt, it is off by the difference or sum of Left and Forward). With Up at 89.9999 or 89.999999 degrees, it returns correctly.
- A rotation beyond the Up range (e.g. Up 120 degrees) is returned in the form (Left+180, 180-Up, Forward+180) ((180, 60, -180)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Read back Euler (0.3,0.2,0.1) and GetEulerRadians() of Yaw 90 degrees` → `roundtrip=(0.300000,0.200000,0.100000) yaw90=(0.000000,-1.570796,0.000000)`
- Partially verified (v44.00, in the editor): `Look with another API: orientation applied to the forward vector (Yaw 90 and Euler Up axis +π/2), and Euler(0, ±π/2, 0) read with YawPitchRoll` → `fwd*Yaw90=(L=-1.000000,U=0.000000,F=0.000000) fwd*EulerUp(+pi/2)=(L=1.000000,U=0.000000,F=0.000000) | EulerUp(+pi/2) as ypr=(-90.000000,0.000000,0.000000) | EulerUp(-pi/2) readback=(0.000000,-1.570796,0.000000) as ypr=(90.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Other inputs: GetEulerRadians of Yaw -90 / 45 degrees, Pitch 30 / Roll 30 degrees, and the degrees version GetEulerDegrees` → `yaw-90=(0.000000,1.570796,0.000000) yaw45 rad=(0.000000,-0.785398,0.000000) yaw45 deg=(0.000000,-45.000000,0.000000) | pitch30=(-0.523599,0.000000,0.000000) roll30=(0.000000,0.000000,0.523599)`
- Verified (v44.00, in the editor; 2 ways: read back, and reading with the degree version / YawPitchRoll)
- Verified (v44.00, in the editor; applying a rotation rebuilt from the read values to a vector matches): `Rebuild the rotation from the Euler and YPR values read back (degrees / radians), apply it to a vector and compare. IsFinite also with a NaN rotation` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## Notes
- A Yaw 90 degree rotation gives an angle of -π/2 around the Up axis (the sign is opposite to Yaw).
- Reading a rotation with Up of exactly ±π/2 makes Left and Forward 0, and information is lost. To save a value and rebuild it, save the rotation itself (`rotation`) or the axis and angle.
- The range is -π to π for Left and Forward, and -π/2 to π/2 for Up. If the angle you put in is outside this, it comes back as a different set of three numbers.
- The order and signs are different from Yaw, Pitch and Roll (→ [GetYawPitchRollRadians](GetYawPitchRollRadians.md)).

## Example
```verse
using { /Verse.org/SpatialMath }

ReadEuler(R:rotation)<reads>:tuple(float, float, float) = R.GetEulerRadians()
```
