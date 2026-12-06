# SpatialMath.FromScalarVector3

> Summary: Util function for converting a scalar `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath. Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Util function for converting a scalar `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
# Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
FromScalarVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3600}
# Util function for converting a scalar `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
# Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
FromScalarVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
- Units are not changed (both are cm, and the scale stays a ratio). There is no angle unit conversion either (a rotation is passed as a quaternion).
- UE is X = forward, Y = right, Z = up; /Verse.org uses Left / Up / Forward (LUF). Right and left are opposite, so the sign of Y is flipped for positions.
- Partially verified (v43.12, in the editor): UE (1,2,3) → scalar (L=2,U=3,F=1), vector (L=-2,U=3,F=1). Verse (L=1,U=2,F=3) → scalar (X=3,Y=1,Z=2), vector (X=3,Y=-1,Z=2).
- `@available {MinUploadedAtFNVersion := 3600}` (FromVector3 etc. are 3400).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `FromScalarVector3 / FromVector3 on (1,2,3) in both directions` → `ue(1,2,3)->verse scalar=(L=2.000000,U=3.000000,F=1.000000) vector=(L=-2.000000,U=3.000000,F=1.000000) | verse(L=1,U=2,F=3)->ue scalar=(X=3.000000,Y=1.000000,Z=2.000000) vector=(X=3.000000,Y=-1.000000,Z=2.000000)`

## Notes
- Scale is a magnitude with no direction, so its sign is not flipped. Using [FromVector3](FromVector3.md) on a scale makes the Y scale negative (a mirror image). Conversely, using this function on a position swaps left and right.
- [FromTransform](FromTransform.md) uses this function for Scale.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/SpatialMath }
ToVerseScale(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = FromScalarVector3(V)
ToUEScale(V:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = FromScalarVector3(V)
```
