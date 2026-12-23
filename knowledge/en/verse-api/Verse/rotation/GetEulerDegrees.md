# rotation.GetEulerDegrees

> Summary: Degrees version of `GetEulerRadians`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `GetEulerRadians`.
(Rotation:rotation).GetEulerDegrees<public>()<reads><predicts>:tuple(float, float, float) = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)
- Extension function: call `X.GetEulerDegrees(...)` on a value of `rotation`

## Specification
  - Left = `Atan2(2(YZ+WX), W²-X²+Y²-Z²)` (-π to π)
  - Up = `-Asin(-2(XY-WZ))` (-π/2 to π/2)
  - Forward = `-Atan2(2(XZ+WY), W²+X²-Y²-Z²)` (-π to π)
- The inverse of [MakeRotationFromEulerRadians](../SpatialMath/MakeRotationFromEulerRadians.md) (angles applied around fixed axes in the order Left → Up → Forward).
- **There is no gimbal lock handling**. When Up is exactly ±90 degrees, the formulas for Left and Forward approach 0/0, and both return 0. It does not return to the original rotation (when rebuilt, it is off by the difference or sum of Left and Forward). With Up at 89.9999 or 89.999999 degrees, it returns correctly.
- A rotation beyond the Up range (e.g. Up 120 degrees) is returned in the form (Left+180, 180-Up, Forward+180) ((180, 60, -180)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetEulerDegrees() of YPR(30,20,10) and reading back Euler(40,25,15)` → `mix=(-24.944586,-26.165762,10.475038) roundtrip=(40.000000,25.000000,15.000000)`
- Verified (v44.00, in the editor; applying a rotation rebuilt from the read values to a vector matches): `Rebuild the rotation from the Euler and YPR values read back (degrees / radians), apply it to a vector and compare. IsFinite also with a NaN rotation` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## Notes
- A rotation with Up of exactly ±90 degrees is returned as (0, ±90, 0), and rebuilding from it gives a different rotation.
- Reading back Yaw, Pitch, and Roll ([GetYawPitchRollDegrees](GetYawPitchRollDegrees.md)) handles gimbal lock, and recreating the rotation gives the same rotation back.

## Example
```verse
using { /Verse.org/SpatialMath }

ReadEuler(R:rotation)<reads>:tuple(float, float, float) = R.GetEulerDegrees()
```
