# SpatialMath.DistanceSquared

> Summary: Returns the squared Euclidean distance between `V1` and `V2`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- Partially verified (v43.12, in the editor): (1,2,3)-(4,6,3) → 25, (0,0)-(3,4) → 25.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector3 (1,2,3)-(4,6,3) and vector2 (0,0)-(3,4)` → `v3=25.000000 v2=25.000000`

## Notes
- When comparing with a radius, using `DistanceSquared(A, B) <= R * R` avoids the need for a square root.
- The same calculation as [DistanceSquared](../../Verse/SpatialMath/DistanceSquared.md) in `/Verse.org/SpatialMath` (only the axis names differ; the length does not depend on the coordinate system).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
IsWithin(A:vector3, B:vector3, Radius:float)<reads><decides>:void =
    DistanceSquared(A, B) <= Radius * Radius
```
