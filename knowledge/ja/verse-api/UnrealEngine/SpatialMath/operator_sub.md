# SpatialMath.operator'-'

> 要約: （旧来の型）ベクトルの引き算（vector2 / vector2i / vector3）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise subtraction of `R` from `L`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 仕様
- 片側だけ確認（v43.12 実機）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector3 (1,2,3)-(10,20,30) / vector2 / vector2i` → `v3=(X=-9.000000,Y=-18.000000,Z=-27.000000) v2=(X=0.500000,Y=6.000000) v2i=(X=6,Y=-5)`

## 注意点
- /Verse.org 側: [operator'-'](../../Verse/SpatialMath/operator_sub.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
