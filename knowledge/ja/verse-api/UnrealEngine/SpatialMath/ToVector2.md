# SpatialMath.ToVector2

> 要約: （旧来の型）vector2i を vector2 に変える。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector2` by converting the components of `V` to `float`s.
(/UnrealEngine.com/Temporary/SpatialMath:)ToVector2<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 仕様
- v43.12: (3,-4) → (3.0,-4.0)。

## 実機での挙動
- v44.00: `vector2i (3,-4) → vector2` → `(X=3.000000,Y=-4.000000)`

## 注意点
- 逆向きは [ToVector2i](ToVector2i.md)（切り捨て、失敗しうる）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
CellCenter(Cell:vector2i, CellSize:float)<transacts>:vector2 =
    (ToVector2(Cell) + vector2{X := 0.5, Y := 0.5}) * CellSize
```
