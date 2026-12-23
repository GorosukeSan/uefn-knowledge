# SpatialMath.MakeRotationFromYawPitchRollDegrees

> 要約: Degrees version of `MakeRotationFromYawPitchRollRadians`
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Degrees version of `MakeRotationFromYawPitchRollRadians`
MakeRotationFromYawPitchRollDegrees<native><public>(YawAngle:float, PitchAngle:float, RollAngle:float)<reads><converges><predicts>:rotation
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算

## 仕様
- 向き（digest の説明どおり）: Yaw は **Down 軸** まわりの右ねじ（+90 で Forward が -Left、つまり右を向く）、Pitch は **Right 軸** まわり（+90 で Forward が Up、上を向く）、Roll は Forward 軸まわり（+90 で Left が Up）。
- 順番: Yaw → Pitch → Roll の順に、回転していく自分の軸まわりに当てる。固定の軸で言うと Roll → Pitch → Yaw。Verse で書くと `MakeRotationDegrees(Forward, R) * MakeRotationDegrees(Left, -P) * MakeRotationDegrees(Up, -Y)`。
- 読み戻しは [GetYawPitchRollDegrees](../rotation/GetYawPitchRollDegrees.md)。Pitch ±90 付近の扱いはそちら。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw 90 で Forward と Left を回す（どちら向きか）` → `fwd*rot={Forward = 0.000000, Left = -1.000000, Up = 0.000000} left*rot={Forward = 1.000000, Left = 0.000000, Up = 0.000000}`
- 確認済み（v44.00 実機、三角関数で手計算したベクトルとの一致）: `度 / ラジアン版・YPR / Euler 版で作った回転を、三角関数で手計算したベクトルと比べる` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## 注意点
- Yaw の正の向きは右回り（上から見て時計回り）。`MakeRotationDegrees(Up, 角度)` や Euler の Up とは逆。
- Pitch の正の向きは上を向く方向。Euler の Left とは逆。

## 例
```verse
using { /Verse.org/SpatialMath }

# Yaw 90: 右を向く
FaceRight()<reads>:rotation = MakeRotationFromYawPitchRollDegrees(90.0, 0.0, 0.0)
```
