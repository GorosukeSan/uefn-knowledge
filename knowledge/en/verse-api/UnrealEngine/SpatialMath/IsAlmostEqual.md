# SpatialMath.IsAlmostEqual

> Summary: Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, AbsoluteTolerance:float)<computes><decides>:void = external {}

# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, AbsoluteTolerance:float)<computes><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation

## Specification
- There is no default tolerance (always pass one).
- Partially verified (v43.12, in the editor): a difference of 0.001 succeeds with a tolerance of 0.01 and fails with 0.0001 (for both vector2 and vector3).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector2 and vector3 with a difference of 0.001 and tolerances of 0.01 / 0.0001` → `v3loose=ok v3tight=fail v2loose=ok v2tight=fail`

## Notes
- The check is per component, so a diagonal difference passes up to √3 times the tolerance (vector3). To check by distance, use `DistanceSquared(A, B) <= Tol * Tol`.
- Not available for vector2i (for int use [Equals](Equals.md) or `=`).
- The [IsAlmostEqual](../../Verse/SpatialMath/IsAlmostEqual.md) of `/Verse.org/SpatialMath` has the same form (per component, absolute error).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Arrived(Pos:vector3, Goal:vector3)<computes><decides>:void =
    IsAlmostEqual[Pos, Goal, 1.0]
```
