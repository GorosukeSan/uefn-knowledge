# SpatialMath.DegreesToRadians

> Summary: Returns radians from `Degrees`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns radians from `Degrees`.
(/UnrealEngine.com/Temporary/SpatialMath:)DegreesToRadians<public>(Degrees:float)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- Partially verified (v43.12, in the editor): 180 → 3.141593, 90 → 1.570796, -360 → -6.283185.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `180 / 90 / -360 degrees` → `180=3.141593 90=1.570796 -360=-6.283185`

## Notes
- `/Verse.org/SpatialMath` also has a function with the same name, [DegreesToRadians](../../Verse/SpatialMath/DegreesToRadians.md). Using both with `using` can be ambiguous, so put the conversions in a separate file (see [FromVector3](FromVector3.md)).
- Functions in this module that take angles use mixed units: `MakeRotation` takes radians, `MakeRotationFromYawPitchRollDegrees` takes degrees, `AngularDistance` returns radians, and `ToString` is written in degrees.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
YawRight45()<reads>:rotation = MakeRotation(vector3{Z := 1.0}, DegreesToRadians(45.0))
```
