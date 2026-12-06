# SpatialMath.AngularDistanceDegrees

> Summary: Degrees version of `AngularDistanceRadians`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `AngularDistanceRadians`.
AngularDistanceDegrees<public>(Rotation1:rotation, Rotation2:rotation)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
- The difference is taken after aligning the signs, so W is 0 or more and the result is **0 to π (0 to 180 degrees)**. The difference between q and -q (the same rotation) is 0.
- Swapping the two gives the same value.
- The unit is different from [Distance](Distance.md) (`1 - |dot product|`, 0 to 1).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The difference between the identity rotation and Up axis 270 degrees (90 if shortest)` → `90.000000`

## Notes
- `GetAngleDegrees()` returns 0 to 360, but this function returns the shortest-side 0 to 180.

## Example
```verse
using { /Verse.org/SpatialMath }

# 向きの差が 5 度以内か
IsClose(A:rotation, B:rotation)<reads>:logic =
    if (AngularDistanceDegrees(A, B) <= 5.0) then true else false
```
