# rotation.GetAngleRadians

> Summary: Returns the radians of right-handed `rotation` around the axis of `rotation`. See also `GetAxis`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Returns the radians of right-handed `rotation` around the axis of `rotation`. See also `GetAxis`.
(Rotation:rotation).GetAngleRadians<native><public>()<reads><converges><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)
- Extension function: call `X.GetAngleRadians(...)` on a value of `rotation`

## Specification
- The W of a quaternion is -1 to 1, so the angle is **0 to 2π (0 to 360 degrees)**. q and -q are the same rotation, but the sign of W gives different values such as 90 and 270 degrees. To get the shortest-side angle (0 to 180 degrees), use `AngularDistanceRadians(IdentityRotation(), R)`.
- `FMath::Acos` clamps the input to -1 to 1 before calculating, so it returns 0 for a rotation whose W is NaN (it does not become NaN).
- Read the axis direction together with [GetAxis](GetAxis.md).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAngleRadians() of Yaw 90 / -90 / 270 / Identity` → `yaw90=1.570796 yawM90=1.570796 yaw270=4.712389 identity=0.000000`
- Partially verified (v44.00, in the editor): `Another way to build: make Up axis 1.5π, π+0.1, and 2π-0.1 with MakeRotationRadians and GetAngleRadians (also consistent with GetAngleDegrees in degrees)` → `radians ctor up1.5pi: axis=(L=0.000000,U=1.000000,F=0.000000) rad=4.712389 | up(pi+0.1)=3.241593 up(2pi-0.1)=6.183185 | deg vs rad*180/pi: 270.000000 vs 270.000000`
- Partially verified (v44.00, in the editor): `A different construction: 280 degrees made by stacking 140 degrees twice, the Invert of 270 degrees, and GetAngleRadians of Slerp(Identity, 270 degrees, 1.0)` → `140x2 composed: axis=(L=0.000000,U=1.000000,F=0.000000) rad=4.886922 | invert of up270: axis=(L=0.000000,U=-1.000000,F=0.000000) rad=4.712389 | slerp(id, up270, 1.0): axis=(L=0.000000,U=-1.000000,F=0.000000) rad=1.570796`
- Verified (v44.00, in the editor; 2 ways: agrees with the angle used to create it, and conversion from the degree version's value)

## Notes
- The angle is not normalized to 0–π. A Yaw of 270 degrees returns 4.712389, and a Yaw of -90 degrees returns 1.570796 with the axis reversed.
- This is not the shortest-side angle. For the shortest side, use [AngularDistanceRadians](../SpatialMath/AngularDistanceRadians.md).
- Even a NaN rotation returns 0, so do not judge "not rotated" from the angle alone.

## Example
```verse
using { /Verse.org/SpatialMath }

# 回転量（0〜π、最短側）
TurnAmount(R:rotation)<reads>:float = AngularDistanceRadians(IdentityRotation(), R)
```
