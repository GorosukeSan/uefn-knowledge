# SpatialMath.DistanceXY

> Summary: Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Z`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Z`.
DistanceXY<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- Partially verified (v43.12, in the editor): (0,0,0)-(3,4,100) → 5, (1,1,5)-(1,1,-5) → 0.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(0,0,0) and (3,4,100) / (1,1,5) and (1,1,-5)` → `a=5.000000 b=0.000000`

## Notes
- The equivalent in `/Verse.org/SpatialMath` is [DistanceForwardLeft](../../Verse/SpatialMath/DistanceForwardLeft.md) (ignores Up). The name is different.
- The squared version is [DistanceSquaredXY](DistanceSquaredXY.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
HorizontalGap(A:vector3, B:vector3)<reads>:float = DistanceXY(A, B)
```
