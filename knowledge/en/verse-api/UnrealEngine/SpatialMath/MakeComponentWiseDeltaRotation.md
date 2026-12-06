# SpatialMath.MakeComponentWiseDeltaRotation

> Summary: Makes a new `rotation` from the component wise subtraction of the Euler angle components in `RotationA` by the Euler angle components in `RotationB` and ensures the returned value is normalized.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a new `rotation` from the component wise subtraction of the Euler angle components in `RotationA` by
# the Euler angle components in `RotationB` and ensures the returned value is normalized.
MakeComponentWiseDeltaRotation<native><public>(RotationA:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, RotationB:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Specification
- Partially verified (v43.12 editor record): (100,10,0) - (30,5,0) → (70,5,0).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(100,10,0) - (30,5,0)` → `delta=(70.000000,5.000000,0.000000)`

## Notes
- To get "the rotation that brings A onto B", use [MakeShortestRotationBetween](MakeShortestRotationBetween.md); for just the angle difference, use [AngularDistance](AngularDistance.md).
- As of v43.12, `/Verse.org/SpatialMath` has no equivalent function (digest).
- To read the result in degrees, use `GetYawPitchRollDegrees()`.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
YawPitchRollDelta(A:rotation, B:rotation)<transacts>:[]float =
    MakeComponentWiseDeltaRotation(A, B).GetYawPitchRollDegrees()
```
