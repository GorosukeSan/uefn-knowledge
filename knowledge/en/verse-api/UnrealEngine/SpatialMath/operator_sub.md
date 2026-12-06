# SpatialMath.operator'-'

> Summary: Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise subtraction of `R` from `L`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- Overloads: 3

## Properties (from the declaration)
- `<computes>`: pure computation

## Specification
- Partially verified (v43.12, in the editor).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector3 (1,2,3)-(10,20,30) / vector2 / vector2i` → `v3=(X=-9.000000,Y=-18.000000,Z=-27.000000) v2=(X=0.500000,Y=6.000000) v2i=(X=6,Y=-5)`

## Notes
- On the /Verse.org side: [operator'-'](../../Verse/SpatialMath/operator_sub.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
