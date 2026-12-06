# SpatialMath.operator'/'

> 要約: （旧来の型）ベクトルの割り算（スカラーと成分ごと）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector2` by dividing the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2` by component-wise division of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector3` by dividing the components of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by component-wise division of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- オーバーロード: 4 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 仕様
- vector2i の割り算は無い（v43.12 digest）。
- 0 で割ったときは float の割り算どおり Inf / NaN になり、失敗はしない（Verse の float の割り算。成分の確認は未検証）。
- 片側だけ確認（v43.12 実機）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector3/2 / vector3/vector3 / vector2/4 / vector2/vector2` → `v3/2=(X=1.000000,Y=2.000000,Z=3.000000) v3/v3=(X=1.000000,Y=0.500000,Z=2.000000) v2/4=(X=1.000000,Y=1.500000) v2/v2=(X=2.000000,Y=2.000000)`

## 注意点
- /Verse.org 側: [operator'/'](../../Verse/SpatialMath/operator_div.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
