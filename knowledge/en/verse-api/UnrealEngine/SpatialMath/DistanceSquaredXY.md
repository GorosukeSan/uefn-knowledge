# SpatialMath.DistanceSquaredXY

> Summary: Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Z`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Z`.
DistanceSquaredXY<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- Partially verified (v43.12, in the editor): (0,0,0)-(3,4,100) → 25.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(0,0,0) and (3,4,100)` → `25.000000`

## Notes
- The same thing in `/Verse.org/SpatialMath` is [DistanceSquaredForwardLeft](../../Verse/SpatialMath/DistanceSquaredForwardLeft.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
IsWithinHorizontally(A:vector3, B:vector3, Radius:float)<reads><decides>:void =
    DistanceSquaredXY(A, B) <= Radius * Radius
```
