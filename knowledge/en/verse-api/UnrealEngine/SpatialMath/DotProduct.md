# SpatialMath.DotProduct

> Summary: Returns the dot product of `V1` and `V2`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:int = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

- Overloads: 3

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<computes>`: pure computation

## Specification
- Effects: the float version is `<reads>`, the vector2i version is `<computes>` (digest).
- Partially verified (v43.12, in the editor): vector3 → 32, vector2 → 11, vector2i → 10.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector3 (1,2,3)·(4,5,6) / vector2 (1,2)·(3,4) / vector2i (2,3)·(-1,4)` → `v3=32.000000 v2=11.000000 v2i=10`

## Notes
- Beware of int overflow in the dot product of vector2i (unverified).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# Target が Rot の前側（半空間）にあれば成功
IsInFront(Rot:rotation, Origin:vector3, Target:vector3)<transacts><decides>:void =
    DotProduct(Rot.GetLocalForward(), Target - Origin) > 0.0
```
