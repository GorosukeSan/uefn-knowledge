# rotation.ApplyWorldRotationY

> 要約: （旧来の rotation）ワールドの Y 軸まわりに回転（ラジアン）を足した回転を返す。正の角度は ApplyPitch と逆向き（+X → -Z）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationY<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.ApplyWorldRotationY(...)` と呼ぶ

## 仕様
- 角度はすべて**ラジアン**。度からは `DegreesToRadians`（[../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)）。
- `Q * D`（ローカル）は今の向きの軸で、`D * Q`（ワールド）はワールドの軸で回す。
- 片側だけ確認（符号）: 実機の記録は Yaw 90 の後で X が (0, 1, 0) のまま（ワールド Y 軸まわりなので動かない）で、ワールド軸で回ることとは一致する。正の角度でどちらへ回るか（符号）は確かめていない。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw90 にワールド Y / ローカル Y の 90 度を足して X を回す` → `worldY:X->(X=0.000000,Y=1.000000,Z=-0.000000) localY:X->(X=0.000000,Y=0.000000,Z=-1.000000)`

## 注意点
- 正の角度は ApplyPitch と逆向き（+X → -Z、機首下げ）。
- `/Verse.org/SpatialMath` には v43.12 時点で `ApplyYaw` などの名前の関数は無い。回転の合成は `operator'*'`（[../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)）、作るのは `MakeRotationFromYawPitchRollDegrees` など（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExWorldY(R:rotation)<transacts>:rotation =
    R.ApplyWorldRotationY(DegreesToRadians(90.0))
```
