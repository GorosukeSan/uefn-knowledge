# SpatialMath.operator'*'

> Summary: Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:int)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise multiplication of `L` and `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by multiplying the components of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by multiplying the components of `R` by `L`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:float, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- Overloads: 7

## Properties (from the declaration)
- `<computes>`: pure computation

## Specification
- There is no vector2 × vector2, vector2i × vector2i or vector2i × float (v43.12 digest).
- Partially verified (v43.12, in the editor).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector3*2 / 2*vector3 / vector3*vector3 / vector2*0.5 / vector2i*3` → `v3*2=(X=2.000000,Y=4.000000,Z=6.000000) 2*v3=(X=2.000000,Y=4.000000,Z=6.000000) v3*v3=(X=2.000000,Y=6.000000,Z=12.000000) v2*0.5=(X=2.000000,Y=3.000000) 3*v2=(X=3.000000,Y=6.000000) v2i*3=(X=6,Y=-9)`

## Notes
- There is no operator that applies a rotation to a vector (on the UE side it is `Rotation.RotateVector(V)`). On the /Verse.org side, `V * Rotation` and `V * Transform` are operators ([operator'*'](../../Verse/SpatialMath/operator_mul.md)).
- For dot and cross products, see [DotProduct](DotProduct.md) / [CrossProduct](CrossProduct.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
