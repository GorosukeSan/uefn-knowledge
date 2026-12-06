# SpatialMath.operator'*'

> 要約: （旧来の型）ベクトルの掛け算（スカラー倍と、vector3 同士は成分ごと）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:int)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise multiplication of `L` and `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by multiplying the components of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by multiplying the components of `R` by `L`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:float, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- オーバーロード: 7 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 仕様
- vector2 × vector2・vector2i × vector2i・vector2i × float は無い（v43.12 digest）。
- 片側だけ確認（v43.12 実機）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector3*2 / 2*vector3 / vector3*vector3 / vector2*0.5 / vector2i*3` → `v3*2=(X=2.000000,Y=4.000000,Z=6.000000) 2*v3=(X=2.000000,Y=4.000000,Z=6.000000) v3*v3=(X=2.000000,Y=6.000000,Z=12.000000) v2*0.5=(X=2.000000,Y=3.000000) 3*v2=(X=3.000000,Y=6.000000) v2i*3=(X=6,Y=-9)`

## 注意点
- 回転をベクトルに当てる演算子は無い（UE 側は `Rotation.RotateVector(V)`）。/Verse.org 側では `V * Rotation`・`V * Transform` が演算子になっている（[operator'*'](../../Verse/SpatialMath/operator_mul.md)）。
- 内積・外積は [DotProduct](DotProduct.md) / [CrossProduct](CrossProduct.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Ops(A:vector3, B:vector3, P:vector2i)<computes>:tuple(vector3, vector3, vector3, vector2i) =
    (A + B * 2.0, -A, A / B, P * 3 - P)
```
