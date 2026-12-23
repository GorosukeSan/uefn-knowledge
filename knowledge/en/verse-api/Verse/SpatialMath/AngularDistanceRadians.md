# SpatialMath.AngularDistanceRadians

> Summary: Returns the smallest angular distance between `Rotation1` and `Rotation2` in radians.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Returns the smallest angular distance between `Rotation1` and `Rotation2` in radians.
AngularDistanceRadians<native><public>(Rotation1:rotation, Rotation2:rotation)<reads><converges><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
- The difference is taken after aligning the signs, so W is 0 or more and the result is **0 to π (0 to 180 degrees)**. The difference between q and -q (the same rotation) is 0.
- Swapping the two gives the same value.
- The unit is different from [Distance](Distance.md) (`1 - |dot product|`, 0 to 1).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AngularDistanceRadians of Identity and Yaw 90 / 270 / 180 / Identity` → `yaw90=1.570796 yaw270=1.570796 yaw180=3.141593 same=0.000000`
- Verified (v44.00, in the editor; agrees with ArcCos of the direction dot product and the angle of the composed rotation): `Compare the angular distance of 2 rotations with the angle of the rotation multiplied by A.Invert() and with the ArcCos of the dot product of the directions` → `deg vs arccos=1 rad vs composed=1 deg=75.000000`

## Notes
- Judge "same orientation" by comparing with a tolerance using this function rather than `=` (`=` distinguishes q and -q).

## Example
```verse
using { /Verse.org/SpatialMath }

IsSameOrientation(A:rotation, B:rotation)<reads>:logic =
    if (AngularDistanceRadians(A, B) < 0.001) then true else false
```
