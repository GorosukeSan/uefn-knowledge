# SpatialMath.TransformVectorNoScale

> 要約: （旧来の型）transform の回転と移動だけをベクトルに適用する（拡大縮小は使わない）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector3` by applying `InTransform` to `InVector` without applying `InTransform.Scale`.
TransformVectorNoScale<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, InVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 片側だけ確認（v43.12 実機記録）: 移動 (10,0,0)・Yaw 90・拡大 3 で (1,0,0) → (10,1,0)、(0,1,0) → (9,0,0)。拡大ありの TransformVector では X → (10,3,0)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `移動 (10,0,0)・Yaw90・拡大 3 の transform で (1,0,0) と (0,1,0) を変換` → `X->(X=10.000000,Y=1.000000,Z=0.000000) Y->(X=9.000000,Y=0.000000,Z=0.000000) withScale X->(X=10.000000,Y=3.000000,Z=0.000000)`

## 注意点
- 拡大率が負（鏡像）の transform でも鏡像にならない。
- [TransformVector](TransformVector.md) との違いは Scale を掛けるかどうかだけ。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
LocalToWorldNoScale(T:transform, Local:vector3)<reads>:vector3 = TransformVectorNoScale(T, Local)
```
