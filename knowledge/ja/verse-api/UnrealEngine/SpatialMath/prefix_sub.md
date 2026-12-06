# SpatialMath.prefix'-'

> 要約: （旧来の型）ベクトルの符号を反転する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector2` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 仕様
- float の成分の 0.0 は -0.0 になる（float の符号反転）。表示や比較で差が出るかは未検証。
- 片側だけ確認（v43.12 実機）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `-vector3(1,-2,3) / -vector2 / -vector2i` → `v3=(X=-1.000000,Y=2.000000,Z=-3.000000) v2=(X=-1.000000,Y=2.000000) v2i=(X=-1,Y=2)`

## 注意点
- /Verse.org 側: [prefix'-'](../../Verse/SpatialMath/prefix_sub.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
