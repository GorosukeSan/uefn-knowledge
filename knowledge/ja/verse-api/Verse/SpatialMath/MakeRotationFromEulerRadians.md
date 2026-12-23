# SpatialMath.MakeRotationFromEulerRadians

> 要約: Makes a `rotation` by applying a post-rotation of `LeftAxisAngle` followed by `UpAxisAngle` and then `ForwardAxisAngle `in that order. Right-handed convention (e.g. a positive rotation around Up takes +Forward to Left).
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `rotation` by applying a post-rotation of `LeftAxisAngle` followed by `UpAxisAngle` and then `ForwardAxisAngle `in that order. Right-handed convention (e.g. a positive rotation around Up takes +Forward to Left).
MakeRotationFromEulerRadians<native><public>(LeftAxisAngle:float, UpAxisAngle:float, ForwardAxisAngle:float)<reads><converges><predicts>:rotation
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- つまり **Left → Up → Forward の順に、どれも固定の軸まわり** に当てる。Verse で書くと `MakeRotationRadians(Left, L) * MakeRotationRadians(Up, U) * MakeRotationRadians(Forward, F)`。
- 各軸の正の向きは右ねじ（`MakeRotationRadians` と同じ）: +Left で Forward が下（-Up）へ、+Up で Forward が Left へ、+Forward で Left が Up へ。
- 角度は 360 度で巻き直さない（Up 360 度は `= IdentityRotation()` が false）。
- 読み戻しは [GetEulerRadians](../rotation/GetEulerRadians.md)。Up がちょうど ±90 度だと読み戻しで Left と Forward が失われる。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Left / Up / Forward 軸の角度をそれぞれ π/2 にして F / L / U に当てる` → `left=F->(L=0.000000,U=-1.000000,F=0.000000) L->(L=1.000000,U=0.000000,F=0.000000) U->(L=0.000000,U=0.000000,F=1.000000) | up=F->(L=1.000000,U=0.000000,F=0.000000) L->(L=0.000000,U=0.000000,F=-1.000000) U->(L=0.000000,U=1.000000,F=0.000000) | fwd=F->(L=0.000000,U=0.000000,F=1.000000) L->(L=0.000000,U=1.000000,F=0.000000) U->(L=-1.000000,U=0.000000,F=0.000000)`
- 片側だけ確認（v44.00 実機）: `Euler (0.3, 0.2, 0.1) を YawPitchRoll（度）で読む` → `euler(0.3,0.2,0.1)->ypr=(-13.127186,-15.967726,5.841104)`
- 確認済み（v44.00 実機、三角関数で手計算したベクトルとの一致）: `度 / ラジアン版・YPR / Euler 版で作った回転を、三角関数で手計算したベクトルと比べる` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## 注意点
- Yaw・Pitch・Roll とは順番（Euler は Left が先、YPR は Roll が先）も符号（Yaw・Pitch は逆向き）も違う。同じ 3 つの数を渡しても別の回転になる。

## 例
```verse
using { /Verse.org/SpatialMath }

EulerRad()<reads>:rotation = MakeRotationFromEulerRadians(0.3, 0.2, 0.1)
```
