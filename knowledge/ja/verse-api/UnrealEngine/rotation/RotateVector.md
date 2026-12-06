# rotation.RotateVector

> 要約: （旧来の rotation）ベクトルを回転する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes a `vector3` by applying `Rotation` to `Vector`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).RotateVector<native><public>(Vector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `rotation` の値に対して `X.RotateVector(...)` と呼ぶ

## 仕様
- 片側だけ確認: 実機記録（Yaw90: (1,2,3) → (-2,1,3)、Pitch90: → (-3,2,1)、Roll90: → (1,3,-2)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw90 / Pitch90 / Roll90 で (1,2,3) を回す` → `yaw90=(X=-2.000000,Y=1.000000,Z=3.000000) pitch90=(X=-3.000000,Y=2.000000,Z=1.000000) roll90=(X=1.000000,Y=3.000000,Z=-2.000000)`

## 注意点
- `GetLocalForward` / `GetLocalRight` / `GetLocalUp` はこの関数に (1,0,0) / (0,1,0) / (0,0,1) を渡したもの。
- `/Verse.org/SpatialMath` では `V * R`（`operator'*'(Vector, Rotation)`）。ベクトルは `FromVector3` で軸を入れ替えてから渡す。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExRotateVector(R:rotation)<reads>:vector3 =
    R.RotateVector(vector3{X := 1.0, Y := 2.0, Z := 3.0})
```
