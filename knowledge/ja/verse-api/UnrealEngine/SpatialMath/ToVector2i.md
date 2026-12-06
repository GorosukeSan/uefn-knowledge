# SpatialMath.ToVector2i

> 要約: （旧来の vector2）各成分を `Int[]` で int にする（0 の方向へ切り捨て）。NaN / Inf の成分があると失敗する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
(/UnrealEngine.com/Temporary/SpatialMath:)ToVector2i<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 丸め: 0 の方向への切り捨て（四捨五入でも Floor でもない）。片側だけ確認（v43.12 実機）: (1.6,-1.6) → (1,-1)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(3,4) の Length / MakeUnitVector / ゼロ / ToVector2i(1.6,-1.6) / ReflectVector` → `len=5.000000 unit={x=0.600000,y=0.800000} zeroUnit=fail toI={x=1,y=-1} reflect={x=1.000000,y=1.000000}`

## 注意点
- 負の座標をマス目にするときは切り捨てだと -0.5 と 0.5 が同じ 0 になる。床関数が要るなら `vector2i{X := Floor[V.X], Y := Floor[V.Y]}` のように自分で書く。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# 0 以上の座標をマス目の番号にする（負の座標には Floor を使う）
CellOf(Pos:vector2, CellSize:float)<reads><decides>:vector2i =
    ToVector2i[Pos / CellSize]
```
