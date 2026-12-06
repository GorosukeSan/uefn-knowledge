# rotation.ApplyWorldRotationX

> 要約: （旧来の rotation）ワールドの X 軸まわりに回転を足した回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +X axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationX<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.ApplyWorldRotationX(...)` と呼ぶ

## 仕様
- 角度はすべて**ラジアン**。度からは `DegreesToRadians`（[../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)）。
- `Q * D`（ローカル）は今の向きの軸で、`D * Q`（ワールド）はワールドの軸で回す。
- 片側だけ確認（向き）: 実機記録（Yaw 90 に足して X → (0, 0, 1)、Y → (-1, 0, 0)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw90 にワールド X 軸 90 度を足して X・Y を回す` → `ypr=(90.000000,90.000000,0.000000) X->(X=0.000000,Y=0.000000,Z=1.000000) Y->(X=-1.000000,Y=0.000000,Z=0.000000)`

## 注意点
- ワールドの軸なので、今の向きに関係なく同じ軸で回る。正の角度は ApplyRoll と逆向き（+Y → +Z）。
- `/Verse.org/SpatialMath` には v43.12 時点で `ApplyYaw` などの名前の関数は無い。回転の合成は `operator'*'`（[../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)）、作るのは `MakeRotationFromYawPitchRollDegrees` など（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExWorldX(R:rotation)<transacts>:rotation =
    R.ApplyWorldRotationX(DegreesToRadians(90.0))
```
