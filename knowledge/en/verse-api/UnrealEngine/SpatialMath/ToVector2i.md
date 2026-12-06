# SpatialMath.ToVector2i

> Summary: Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
(/UnrealEngine.com/Temporary/SpatialMath:)ToVector2i<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- Rounding: truncation toward 0 (neither round-to-nearest nor Floor). Partially verified (v43.12, in the editor): (1.6,-1.6) → (1,-1).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Length / MakeUnitVector / zero / ToVector2i(1.6,-1.6) / ReflectVector of (3,4)` → `len=5.000000 unit={x=0.600000,y=0.800000} zeroUnit=fail toI={x=1,y=-1} reflect={x=1.000000,y=1.000000}`

## Notes
- When turning negative coordinates into grid cells, truncation makes -0.5 and 0.5 both 0. If you need a floor function, write your own such as `vector2i{X := Floor[V.X], Y := Floor[V.Y]}`.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# 0 以上の座標をマス目の番号にする（負の座標には Floor を使う）
CellOf(Pos:vector2, CellSize:float)<reads><decides>:vector2i =
    ToVector2i[Pos / CellSize]
```
