# SpatialMath.MakeRotation

> 要約: （旧来の型）軸と角度（ラジアン、左手系）から回転を作る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes a `rotation` from `Axis` and `AngleRadians` using a left-handed sign convention (e.g. a positive rotation around +Z takes +X to +Y). If `Axis.IsAlmostZero[]`, make the identity rotation.
MakeRotation<native><public>(Axis:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, AngleRadians:float)<reads><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算

## 仕様
- 角度はラジアン。左手系の符号: +Z まわりの正の角度で +X（前）が +Y（右）へ回る。
- 片側だけ確認（v43.12 実機）: Z 軸 90 度で X → (0,1,0)、YawPitchRoll = (90,0,0)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Z 軸 90 度で X を回す` → `rotateX=(X=0.000000,Y=1.000000,Z=0.000000) ypr=(90.000000,0.000000,0.000000)`

## 注意点
- `/Verse.org/SpatialMath` の [MakeRotationRadians](../../Verse/SpatialMath/MakeRotationRadians.md) は右手系で符号が逆（Up まわりの正の角度で Forward → Left）。さらに長さ 0 の軸では NaN の回転になる（そのページの実機での記録）。
- 度で作るなら `DegreesToRadians` を通すか [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
YawRight45()<reads>:rotation = MakeRotation(vector3{Z := 1.0}, DegreesToRadians(45.0))
```
