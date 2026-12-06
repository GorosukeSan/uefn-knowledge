# SpatialMath.DistanceXY

> 要約: （旧来の vector3）Z を無視した 2 点の距離。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Z`.
DistanceXY<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 片側だけ確認（v43.12 実機）: (0,0,0)-(3,4,100) → 5、(1,1,5)-(1,1,-5) → 0。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0,0,0) と (3,4,100) / (1,1,5) と (1,1,-5)` → `a=5.000000 b=0.000000`

## 注意点
- `/Verse.org/SpatialMath` で同じものは [DistanceForwardLeft](../../Verse/SpatialMath/DistanceForwardLeft.md)（Up を無視）。名前が違う。
- 2 乗版は [DistanceSquaredXY](DistanceSquaredXY.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
HorizontalGap(A:vector3, B:vector3)<reads>:float = DistanceXY(A, B)
```
