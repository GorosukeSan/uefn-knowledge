# rotation.ApplyYaw

> 要約: （旧来の rotation）今の回転のローカル +Z 軸まわりにヨー（ラジアン、正で右を向く）を足した回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by applying `YawRightRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyYaw<native><public>(YawRightRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.ApplyYaw(...)` と呼ぶ

## 仕様
- 実装: `InitialRotation.Quaternion * FQuat(UpVector, YawRightRadians)`（ローカルの +Z まわり）。
- 角度はすべて**ラジアン**。度からは `DegreesToRadians`（[../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)）。
- `Q * D`（ローカル）は今の向きの軸で、`D * Q`（ワールド）はワールドの軸で回す。
- 片側だけ確認（向き）: 実機記録（Yaw 90 で X → (0, 1, 0)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `単位回転に Yaw/Pitch/Roll 90 度を足して軸を回す` → `yaw90:X->(X=0.000000,Y=1.000000,Z=0.000000) pitch90:X->(X=0.000000,Y=0.000000,Z=1.000000) roll90:Y->(X=0.000000,Y=0.000000,Z=-1.000000)`

## 注意点
- 正の角度で右（+Y）を向く。`MakeRotation(Z 軸, a)` と同じ向き。
- `/Verse.org/SpatialMath` には v43.12 時点で `ApplyYaw` などの名前の関数は無い。回転の合成は `operator'*'`（[../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)）、作るのは `MakeRotationFromYawPitchRollDegrees` など（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExYaw(R:rotation)<transacts>:rotation =
    R.ApplyYaw(DegreesToRadians(90.0))
```
