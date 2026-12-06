# SpatialMath.ToVector2

> Summary: Makes a `vector2` by converting the components of `V` to `float`s.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2` by converting the components of `V` to `float`s.
(/UnrealEngine.com/Temporary/SpatialMath:)ToVector2<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Specification
- Partially verified (v43.12, in the editor): (3,-4) → (3.0,-4.0).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector2i (3,-4) → vector2` → `(X=3.000000,Y=-4.000000)`

## Notes
- For the reverse direction, see [ToVector2i](ToVector2i.md) (truncates, and can fail).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
CellCenter(Cell:vector2i, CellSize:float)<transacts>:vector2 =
    (ToVector2(Cell) + vector2{X := 0.5, Y := 0.5}) * CellSize
```
