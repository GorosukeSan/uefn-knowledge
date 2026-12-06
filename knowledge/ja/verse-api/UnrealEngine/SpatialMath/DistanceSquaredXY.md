# SpatialMath.DistanceSquaredXY

> 要約: （旧来の vector3）Z を無視した 2 点の距離の 2 乗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Z`.
DistanceSquaredXY<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 片側だけ確認（v43.12 実機）: (0,0,0)-(3,4,100) → 25。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0,0,0) と (3,4,100)` → `25.000000`

## 注意点
- `/Verse.org/SpatialMath` で同じものは [DistanceSquaredForwardLeft](../../Verse/SpatialMath/DistanceSquaredForwardLeft.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
IsWithinHorizontally(A:vector3, B:vector3, Radius:float)<reads><decides>:void =
    DistanceSquaredXY(A, B) <= Radius * Radius
```
