# rotation.ApplyRoll

> 要約: （旧来の rotation）ロール（時計回り、ラジアン）を足した回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by applying `RollClockwiseRadians` of right-handed rotation around the local +X axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyRoll<native><public>(RollClockwiseRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.ApplyRoll(...)` と呼ぶ

## 仕様
- 実装: `InitialRotation.Quaternion * FQuat(ForwardVector, -RollClockwiseRadians)`（ローカルの +X まわりに、符号を反転して回す）。
- 角度はすべて**ラジアン**。度からは `DegreesToRadians`（[../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)）。
- `Q * D`（ローカル）は今の向きの軸で、`D * Q`（ワールド）はワールドの軸で回す。
- 片側だけ確認（向き）: 実機記録（Roll 45 で Y → (0, 0.707, -0.707)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `単位回転に Roll 45 度を足して YawPitchRoll と Y・Z を回した結果` → `ypr=(0.000000,0.000000,45.000000) Y->(X=0.000000,Y=0.707107,Z=-0.707107) Z->(X=0.000000,Y=0.707107,Z=0.707107)`

## 注意点
- 正の角度で +Y（右）が下（-Z）へ動く。`ApplyWorldRotationX` は正の角度で逆向き。
- `/Verse.org/SpatialMath` には v43.12 時点で `ApplyYaw` などの名前の関数は無い。回転の合成は `operator'*'`（[../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)）、作るのは `MakeRotationFromYawPitchRollDegrees` など（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExRoll(R:rotation)<transacts>:rotation =
    R.ApplyRoll(DegreesToRadians(45.0))
```
