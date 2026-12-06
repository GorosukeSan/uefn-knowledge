# SpatialMath.prefix'-'

> Summary: Makes a `vector2` by inverting the signs of `Operand`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- Overloads: 3

## Properties (from the declaration)
- `<computes>`: pure computation

## Specification
- A float component of 0.0 becomes -0.0 (float sign inversion). Whether this makes a difference in display or comparison is unverified.
- Partially verified (v43.12, in the editor).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `-vector3(1,-2,3) / -vector2 / -vector2i` → `v3=(X=-1.000000,Y=2.000000,Z=-3.000000) v2=(X=-1.000000,Y=2.000000) v2i=(X=-1,Y=2)`

## Notes
- /Verse.org side: [prefix'-'](../../Verse/SpatialMath/prefix_sub.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
