# SpatialMath.MakeRotationDegrees

> 要約: Degrees version of `MakeRotationRadians`
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `MakeRotationRadians`
MakeRotationDegrees<public>(Axis:vector3, Angle:float)<reads><predicts>:rotation = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 角度の向きは右ねじ: +Up まわりの正の角度で Forward が Left へ回る。UE の `FQuat` は逆向きなので角度の符号を反転している。
- 軸の長さは結果に関係しない（長さ 1e-30〜1e12 でも同じ回転）。長さ 0（-0.0 を含む）の軸では 0 × Inf で四元数の X・Y・Z が NaN になり、失敗はしない。
- 角度は 360 度で巻き直さない。360 度で作ると四元数が恒等の -1 倍になり、向きは同じだが `= IdentityRotation()` は false、`GetAngleDegrees()` は 360。
- 角度が NaN・Inf なら NaN の回転。1e30 のような大きな角度は有限の回転になる。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up 軸 90 度で Forward を回す` → `fwd*rot={Forward = 0.000000, Left = 1.000000, Up = 0.000000} ypr=(-90.000000,0.000000,0.000000)`
- 確認済み（v44.00 実機、三角関数で手計算したベクトルとの一致）: `度 / ラジアン版・YPR / Euler 版で作った回転を、三角関数で手計算したベクトルと比べる` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## 注意点
- Yaw とは向きが逆。`MakeRotationDegrees(Up, 90)` は左を向き、`MakeRotationFromYawPitchRollDegrees(90, 0, 0)` は右を向く。

## 例
```verse
using { /Verse.org/SpatialMath }

TurnLeft90(V:vector3)<reads>:vector3 = V * MakeRotationDegrees(vector3{Left:=0.0, Up:=1.0, Forward:=0.0}, 90.0)
```
