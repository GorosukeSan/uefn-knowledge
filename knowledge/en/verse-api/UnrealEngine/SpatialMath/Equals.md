# SpatialMath.Equals

> Summary: Makes a `vector2i` that is component-wise equal to `V1` and `V2`. Fails if any component of `V1` does not equal the corresponding component of `V2`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2i` that is component-wise equal to `V1` and `V2`.
# Fails if any component of `V1` does not equal the corresponding component of `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)Equals<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation

## Specification
- Success when equal: Partially verified (v43.12, in the editor).
- This module has no `Equals` for vector3 / vector2 (v43.12 digest).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Dot / Equals / ToVector2 / ToString of vector2i` → `dot=23 eq=ok toF={x=2.000000,y=3.000000} str={x=2,y=3}`

## Notes
- Comparing float vector3 / vector2 with `=` requires an exact match, so use [IsAlmostEqual](IsAlmostEqual.md) if you want to allow error.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
SameCell(A:vector2i, B:vector2i)<computes><decides>:void =
    Equals[A, B]
```
