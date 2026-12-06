# SpatialMath.DistanceSquared

> 要約: （旧来の型）2 点の距離の 2 乗（vector2 / vector3）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 片側だけ確認（v43.12 実機）: (1,2,3)-(4,6,3) → 25、(0,0)-(3,4) → 25。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector3 (1,2,3)-(4,6,3) と vector2 (0,0)-(3,4)` → `v3=25.000000 v2=25.000000`

## 注意点
- 半径との比較は `DistanceSquared(A, B) <= R * R` にすると平方根が要らない。
- `/Verse.org/SpatialMath` の [DistanceSquared](../../Verse/SpatialMath/DistanceSquared.md) と同じ計算（軸の名前が違うだけで、長さは座標系に依らない）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
IsWithin(A:vector3, B:vector3, Radius:float)<reads><decides>:void =
    DistanceSquared(A, B) <= Radius * Radius
```
