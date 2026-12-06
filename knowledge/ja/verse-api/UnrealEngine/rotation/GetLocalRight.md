# rotation.GetLocalRight

> 要約: （旧来の rotation）回転後の右向き（ローカル Y）の単位ベクトル。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a unit `vector3` pointing in the the local space *right* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=0.0, Y:=1.0, Z:=0.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalRight<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.GetLocalRight(...)` と呼ぶ

## 仕様
- 単位回転なら X = 前、Y = 右、Z = 上 のとおりの軸を返す。
- 片側だけ確認: 実機記録（Yaw90 で (-1, 0, 0)、Roll90 で (0, 0, -1)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw90 / Roll90 の GetLocalRight` → `yaw90=(X=-1.000000,Y=0.000000,Z=0.000000) roll90=(X=0.000000,Y=0.000000,Z=-1.000000) identity=(X=0.000000,Y=1.000000,Z=0.000000)`

## 注意点
- `/Verse.org/SpatialMath` 版は [GetLeftAxis](../../Verse/rotation/GetLeftAxis.md)（向きが逆）。`/Verse.org` は Left が +、こちらは Right が + なので、右向きは `-GetLeftAxis()` に当たる。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExGetLocalRight(R:rotation)<transacts>:vector3 =
    R.GetLocalRight()
```
