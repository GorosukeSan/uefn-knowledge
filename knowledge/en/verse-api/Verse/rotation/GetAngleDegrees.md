# rotation.GetAngleDegrees

> Summary: Degrees version of GetAngleRadians
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of GetAngleRadians
(Rotation:rotation).GetAngleDegrees<public>()<reads><predicts>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)
- Extension function: call `X.GetAngleDegrees(...)` on a value of `rotation`

## Specification
- The W of a quaternion is -1 to 1, so the angle is **0 to 2π (0 to 360 degrees)**. q and -q are the same rotation, but the sign of W gives different values such as 90 and 270 degrees. To get the shortest-side angle (0 to 180 degrees), use `AngularDistanceRadians(IdentityRotation(), R)`.
- `FMath::Acos` clamps the input to -1 to 1 before calculating, so it returns 0 for a rotation whose W is NaN (it does not become NaN).
- Read the axis direction together with [GetAxis](GetAxis.md).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAngleDegrees() of Yaw 90 / 270, Up axis 200 degrees, and Identity` → `yaw90=90.000000 yaw270=270.000000 axis200=200.000000 identity=0.000000`
- Partially verified (v44.00, in the editor): `A different construction: R*R*R (270 degrees) made by stacking an Up axis 90 degrees three times, and GetAngleDegrees at 179 / 181 / 359 / -181 degrees (around 180 degrees)` → `compose 3x90: axis=(L=0.000000,U=1.000000,F=0.000000) deg=270.000000 | up179=179.000000 up181=181.000000 up359=359.000000 up-181=181.000000`
- Partially verified (v44.00, in the editor): `Round trip: read the axis and angle of 270 degrees, rebuild the same rotation, and compare with AngularDistanceDegrees. Also read the Invert'ed rotation and the 90 degrees with the axis flipped` → `up270: axis=(L=0.000000,U=1.000000,F=0.000000) deg=270.000000 | rebuild(axis,deg) distanceDeg=0.000000 | invert: axis=(L=0.000000,U=-1.000000,F=0.000000) deg=270.000000 | axis -Up 90: axis=(L=0.000000,U=-1.000000,F=0.000000) deg=90.000000`
- Verified (v44.00, in the editor; 2 ways: agrees with the angle used to create it, and distance 0 from a rotation rebuilt from the read axis and angle)

## Notes
- The angle is not normalized to 0–180. A Yaw of 270 degrees returns 270, and a Yaw of -90 degrees returns 90 with the axis reversed.
- For the shortest-side angle (0 to 180), use [AngularDistanceDegrees](../SpatialMath/AngularDistanceDegrees.md)`(IdentityRotation(), R)`.

## Example
```verse
using { /Verse.org/SpatialMath }

# 最短側の回転量（度、0〜180）
TurnDegrees(R:rotation)<reads>:float = AngularDistanceDegrees(IdentityRotation(), R)
```
