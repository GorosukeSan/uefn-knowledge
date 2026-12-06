# rotation.ApplyLocalRotationY

> 要約: （旧来の rotation）回転後のローカル Y 軸（右向き）まわりに回転（ラジアン）を足した回転を返す。正の角度は機首下げで、ApplyPitch と符号が逆。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyLocalRotationY<public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.ApplyLocalRotationY(...)` と呼ぶ

## 仕様
- 角度はすべて**ラジアン**。度からは `DegreesToRadians`（[../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)）。
- `Q * D`（ローカル）は今の向きの軸で、`D * Q`（ワールド）はワールドの軸で回す。
- 片側だけ確認（符号）: 実機の記録（Yaw 90 にローカル Y 90 で X → (0, 0, -1)、Pitch = -90）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw90 にローカル Y 軸 90 度 / 単位回転にローカル Y 90 度、で X を回す` → `yaw90+localY90: X->(X=0.000000,Y=0.000000,Z=-1.000000) ypr=(90.000000,-90.000000,0.000000) | id+localY90: X->(X=0.000000,Y=0.000000,Z=-1.000000)`

## 注意点
- **`ApplyPitch` と符号が逆**: `R.ApplyLocalRotationY(a)` は `R.ApplyPitch(-a)` と同じ回転。正の角度で機首下げ。
- `/Verse.org/SpatialMath` には v43.12 時点で `ApplyYaw` などの名前の関数は無い。回転の合成は `operator'*'`（[../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)）、作るのは `MakeRotationFromYawPitchRollDegrees` など（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLocalY(R:rotation)<transacts>:rotation =
    R.ApplyLocalRotationY(DegreesToRadians(90.0))
```
