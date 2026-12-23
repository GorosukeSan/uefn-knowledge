# SpatialMath.MakeRotationFromYawPitchRollRadians

> 要約: Makes a `rotation` by applying a pre-rotation of `YawAngle` followed by `PitchAngle` and then `RollAngle`, in that order: * *yaw* is right-handed rotation about the Down axis, * *pitch* is right-handed rotation about the Right axis, * *roll* is right-handed rotation about the Forward axis.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Makes a `rotation` by applying a pre-rotation of `YawAngle` followed by `PitchAngle` and then `RollAngle`, in that order:
# * *yaw* is right-handed rotation about the Down axis,
# * *pitch* is right-handed rotation about the Right axis,
# * *roll* is right-handed rotation about the Forward axis.
MakeRotationFromYawPitchRollRadians<public>(YawAngle:float, PitchAngle:float, RollAngle:float)<reads><predicts>:rotation = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 向き（digest の説明どおり）: Yaw は **Down 軸** まわりの右ねじ（+90 で Forward が -Left、つまり右を向く）、Pitch は **Right 軸** まわり（+90 で Forward が Up、上を向く）、Roll は Forward 軸まわり（+90 で Left が Up）。
- 順番: Yaw → Pitch → Roll の順に、回転していく自分の軸まわりに当てる。固定の軸で言うと Roll → Pitch → Yaw。Verse で書くと `MakeRotationDegrees(Forward, R) * MakeRotationDegrees(Left, -P) * MakeRotationDegrees(Up, -Y)`。
- 読み戻しは [GetYawPitchRollDegrees](../rotation/GetYawPitchRollDegrees.md)。Pitch ±90 付近の扱いはそちら。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw / Pitch / Roll をそれぞれ π/2 にして F / L / U に当てる` → `yaw=F->(L=-1.000000,U=0.000000,F=0.000000) L->(L=0.000000,U=0.000000,F=1.000000) U->(L=0.000000,U=1.000000,F=0.000000) | pitch=F->(L=0.000000,U=1.000000,F=0.000000) L->(L=1.000000,U=0.000000,F=0.000000) U->(L=0.000000,U=0.000000,F=-1.000000) | roll=F->(L=0.000000,U=0.000000,F=1.000000) L->(L=0.000000,U=1.000000,F=0.000000) U->(L=-1.000000,U=0.000000,F=0.000000)`
- 片側だけ確認（v44.00 実機）: `(π/6, π/9, π/18) で作り GetYawPitchRollDegrees で読み戻す` → `ypr=(30.000000,20.000000,10.000000)`
- 確認済み（v44.00 実機、三角関数で手計算したベクトルとの一致）: `度 / ラジアン版・YPR / Euler 版で作った回転を、三角関数で手計算したベクトルと比べる` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## 例
```verse
using { /Verse.org/SpatialMath }

YPRRad()<reads>:rotation = MakeRotationFromYawPitchRollRadians(PiFloat / 2.0, 0.0, 0.0)
```
