# rotation.ApplyPitch

> 要約: （旧来の rotation）ピッチ（上向き、ラジアン）を足した回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by applying `PitchUpRadians` of right-handed rotation around the local +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyPitch<native><public>(PitchUpRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.ApplyPitch(...)` と呼ぶ

## 仕様
- 角度はすべて**ラジアン**。度からは `DegreesToRadians`（[../SpatialMath/DegreesToRadians.md](../SpatialMath/DegreesToRadians.md)）。
- `Q * D`（ローカル）は今の向きの軸で、`D * Q`（ワールド）はワールドの軸で回す。
- 片側だけ確認（向き）: 実機記録（Pitch 30 を 2 回で X → (0.5, 0, 0.866)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `単位回転に Pitch 30 度を 2 回足して YawPitchRoll を読む` → `once=(0.000000,30.000000,0.000000) twice=(0.000000,60.000000,0.000000) X->(X=0.500000,Y=0.000000,Z=0.866025)`

## 注意点
- 正の角度で機首上げ（+X → +Z）。`ApplyLocalRotationY` と `ApplyWorldRotationY` は正の角度で逆（機首下げ）になる。
- `/Verse.org/SpatialMath` には v43.12 時点で `ApplyYaw` などの名前の関数は無い。回転の合成は `operator'*'`（[../../Verse/SpatialMath/operator_mul.md](../../Verse/SpatialMath/operator_mul.md)）、作るのは `MakeRotationFromYawPitchRollDegrees` など（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExPitch(R:rotation)<transacts>:rotation =
    R.ApplyPitch(DegreesToRadians(30.0))
```
