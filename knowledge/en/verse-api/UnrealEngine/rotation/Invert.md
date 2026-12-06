# rotation.Invert

> Summary: Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)Invert<native><public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.Invert(...)` on a value of `rotation`

## Specification
- `R.RotateBy(R.Invert())` and `R.Invert().RotateBy(R)` are both identity rotations.
- `<transacts>` (`/Verse.org` version is `<reads><converges>`).
- Partially verified (in the editor): the Yaw/Pitch/Roll of `Invert` (-31.5667, -17.2294, 10.3141) match the values in the editor record.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `YawPitchRoll of the Invert of Yaw30+Pitch20, and the result of RotateBy with the original` → `invert=(-31.566704,-17.229397,10.314105) A.RotateBy(inv)=(0.000000,0.000000,0.000000) inv(A(X))=(X=1.000000,Y=0.000000,Z=-0.000000)`

## Notes
- The inverse rotation's Yaw/Pitch/Roll is not the original with signs flipped (the inverse of Yaw30 + Pitch20 is (-31.6, -17.2, 10.3)). Do not rebuild a rotation by negating Euler angles.
- `/Verse.org/SpatialMath` version: [../../Verse/rotation/Invert.md](../../Verse/rotation/Invert.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExInvert(R:rotation)<transacts>:rotation =
    R.Invert()
```
