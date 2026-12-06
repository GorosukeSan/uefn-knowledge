# rotation.ApplyWorldRotationZ

> 要約: （旧来の rotation）ワールドの Z 軸まわりに回転を足した回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationZ<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.ApplyWorldRotationZ(...)` と呼ぶ

## 仕様
- 角度はすべて**ラジアン**。度からは `DegreesToRadians`（[../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)）。
- `Q * D`（ローカル）は今の向きの軸で、`D * Q`（ワールド）はワールドの軸で回す。
- 片側だけ確認（向き）: 実機記録（Pitch 90 にワールド Z 90 で Y → (-1, 0, 0)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Pitch90 にワールド Z 軸 90 度を足して X を回す` → `ypr=(90.000000,90.000000,0.000000) X->(X=0.000000,Y=0.000000,Z=1.000000)`

## 注意点
- 正の角度で +X → +Y（ApplyYaw と同じ向き）。ただし軸はワールドの +Z なので、傾いた回転に足すと ApplyYaw とは結果が違う。
- `/Verse.org/SpatialMath` には v43.12 時点で `ApplyYaw` などの名前の関数は無い。回転の合成は `operator'*'`（[../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)）、作るのは `MakeRotationFromYawPitchRollDegrees` など（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExWorldZ(R:rotation)<transacts>:rotation =
    R.ApplyWorldRotationZ(DegreesToRadians(90.0))
```
