# SpatialMath.TransformVector

> 要約: （旧来の型）transform をベクトルに適用する（NoScale は拡大縮小を除く）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector3` by applying `InTransform` to `InVector`.
TransformVector<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, InVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- **移動も足す**（点として変換する）。
- 片側だけ確認（v43.12 実機）: 移動 X10・Yaw 90・拡大 2 で X → (10,2,0)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `移動 X10・Yaw90・拡大 2 の transform で X を変換` → `TransformVector=(X=10.000000,Y=2.000000,Z=0.000000) NoScale=(X=10.000000,Y=1.000000,Z=0.000000)`

## 注意点
- 拡大率を無視するなら [TransformVectorNoScale](TransformVectorNoScale.md)。
- 方向ベクトル（移動を足したくない）なら `InTransform.Rotation.RotateVector(V)` を直接使う。
- `/Verse.org/SpatialMath` では `InVector * InTransform`（[operator'*'](../../Verse/SpatialMath/operator_mul.md)、式は `((Scale * V) * Rotation) + Translation` で同じ順）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
LocalToWorld(T:transform, Local:vector3)<reads>:vector3 = TransformVector(T, Local)
```
