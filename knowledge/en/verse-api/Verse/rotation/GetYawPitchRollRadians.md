# rotation.GetYawPitchRollRadians

> Summary: Makes a `tuple(float, float, float)` with three elements: * *yaw* of `rotation` in radians * *pitch* of `rotation` in radians * *roll* of `rotation` in radians using the conventions of `MakeRotationFromYawPitchRollRadians`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Makes a `tuple(float, float, float)` with three elements:
# * *yaw* of `rotation` in radians
# * *pitch* of `rotation` in radians
# * *roll* of `rotation` in radians
# using the conventions of `MakeRotationFromYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollRadians<public>()<reads><predicts>:tuple(float, float, float) = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)
- Extension function: call `X.GetYawPitchRollRadians(...)` on a value of `rotation`

## Specification
- Same direction as [MakeRotationFromYawPitchRollDegrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) (Yaw is around the Down axis, Pitch around the Right axis; the signs are opposite to Euler's Up and Left).
- A rotation with Pitch above 90 degrees is returned in the form (Yaw+180, 180-Pitch, Roll+180).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetYawPitchRollRadians() of YPR(30,20,10 degrees) and YPR(0.5,-0.25,1.0 rad)` → `mix=(0.523599,0.349066,0.174533) radRoundtrip=(0.500000,-0.250000,1.000000)`
- Verified (v44.00, in the editor; applying a rotation rebuilt from the read values to a vector matches): `Rebuild the rotation from the Euler and YPR values read back (degrees / radians), apply it to a vector and compare. IsFinite also with a NaN rotation` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## Notes
- Even when you pass radians, the calculation is done internally in degrees and converted back to radians, so rounding differences can appear.

## Example
```verse
using { /Verse.org/SpatialMath }

ReadYPR(R:rotation)<reads>:tuple(float, float, float) = R.GetYawPitchRollRadians()
```
