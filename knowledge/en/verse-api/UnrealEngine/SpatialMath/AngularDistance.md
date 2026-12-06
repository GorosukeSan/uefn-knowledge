# SpatialMath.AngularDistance

> Summary: Returns the 'smallest angular distance' between `Rotation1` and `Rotation2` in radians.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Returns the 'smallest angular distance' between `Rotation1` and `Rotation2` in radians.
AngularDistance<native><public>(Rotation1:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Rotation2:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- The unit is radians. Pass it through `RadiansToDegrees` to get degrees.
- Partially verified (v43.12 editor record): Yaw 30 and Yaw 90 → 60 degrees, Identity and Pitch 90 → 90 degrees, same rotation → 0.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AngularDistance (converted to degrees) of Yaw30 and Yaw90 / Yaw0 and Pitch90 / the same rotation` → `y30-y90=60.000000 id-p90=90.000000 same=0.000000`

## Notes
- `/Verse.org/SpatialMath` version has different names: [AngularDistanceRadians](../../Verse/SpatialMath/AngularDistanceRadians.md) / [AngularDistanceDegrees](../../Verse/SpatialMath/AngularDistanceDegrees.md).
- The similar function [Distance](Distance.md) (rotation version) returns `1 - |q1·q2|` (0 to 1) rather than an angle.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# 2 つの rotation の差が 5 度未満なら成功
IsNearlySameRotation(A:rotation, B:rotation)<reads><decides>:void =
    RadiansToDegrees(AngularDistance(A, B)) < 5.0
```
