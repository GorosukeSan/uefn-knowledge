# SpatialMath.operator'+'

> Summary: Makes a `vector2` by component-wise addition of `Left` and `Right`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise addition of `L` and `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- Overloads: 3

## Properties (from the declaration)
- `<computes>`: pure computation

## Specification
- There is no vector + float overload (per the v43.12 digest).
- Partially verified (v43.12, in the editor).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector3 (1,2,3)+(10,20,30) / vector2 / vector2i` → `v3=(X=11.000000,Y=22.000000,Z=33.000000) v2=(X=1.500000,Y=-2.000000) v2i=(X=-4,Y=9)`

## Notes
- Vectors of different types (UE vector3 and /Verse.org vector3) cannot be added. Convert them first with [FromVector3](FromVector3.md).
- /Verse.org side: [operator'+'](../../Verse/SpatialMath/operator_add.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
