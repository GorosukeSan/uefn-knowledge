# SpatialMath.operator'/'

> Summary: Makes a `vector2` by dividing the components of `Left` by `Right`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2` by dividing the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2` by component-wise division of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector3` by dividing the components of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by component-wise division of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- Overloads: 4

## Properties (from the declaration)
- `<computes>`: pure computation

## Specification
- There is no division for vector2i (v43.12 digest).
- Dividing by 0 gives Inf / NaN as in float division and does not fail (Verse float division; the per-component behavior is unverified).
- Partially verified (v43.12, in the editor).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector3/2 / vector3/vector3 / vector2/4 / vector2/vector2` → `v3/2=(X=1.000000,Y=2.000000,Z=3.000000) v3/v3=(X=1.000000,Y=0.500000,Z=2.000000) v2/4=(X=1.000000,Y=1.500000) v2/v2=(X=2.000000,Y=2.000000)`

## Notes
- /Verse.org side: [operator'/'](../../Verse/SpatialMath/operator_div.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
