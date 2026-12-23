# SpatialMath.DotProduct

> Summary: Returns the dot product of `V1` and `V2`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns the dot product of `V1` and `V2`.
DotProduct<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- It can become NaN if it contains Inf (`Inf*0` is NaN).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(1,2,3) and (4,5,6)` → `32.000000`

## Notes
- Cannot be used inside a function with `<computes>`. If needed, write the component multiplication yourself (if only the four arithmetic operations are used, it passes with `<computes>`).
- `/UnrealEngine.com` version: [UnrealEngine/SpatialMath/DotProduct](../../UnrealEngine/SpatialMath/DotProduct.md).

## Example
```verse
using { /Verse.org/SpatialMath }

# Target が Facing の前方 ±90 度の内側にあるか
IsInFront(Pos:vector3, Facing:vector3, Target:vector3)<reads><decides>:void =
    DotProduct(Facing, Target - Pos) > 0.0
```
