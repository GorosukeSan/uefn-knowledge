# rotation.ApplyLocalRotationZ

> 要約: （旧来の rotation）回転後のローカル Z 軸まわりに回転を足した回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyLocalRotationZ<public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.ApplyLocalRotationZ(...)` と呼ぶ

## 仕様
- 角度はすべて**ラジアン**。度からは `DegreesToRadians`（[../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)）。
- `Q * D`（ローカル）は今の向きの軸で、`D * Q`（ワールド）はワールドの軸で回す。
- 片側だけ確認（向き）: 実機記録（Pitch 90 にローカル Z 90 で Y → (0, 0, -1)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Pitch90 にローカル Z 軸 90 度 / ワールド Z 軸 90 度、で Y を回す` → `pitch90+localZ90: Y->(X=-0.000000,Y=0.000000,Z=-1.000000) ypr=(90.000000,0.000000,90.000000) | pitch90+worldZ90: Y->(X=-1.000000,Y=0.000000,Z=0.000000)`

## 注意点
- Verse で書かれた関数（native ではない）。
- `/Verse.org/SpatialMath` には v43.12 時点で `ApplyYaw` などの名前の関数は無い。回転の合成は `operator'*'`（[../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)）、作るのは `MakeRotationFromYawPitchRollDegrees` など（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLocalZ(R:rotation)<transacts>:rotation =
    R.ApplyLocalRotationZ(DegreesToRadians(90.0))
```
