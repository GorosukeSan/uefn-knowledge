# SpatialMath.MakeRotationFromEulerDegrees

> 要約: Degrees version of `MakeRotationFromEulerRadians`
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `MakeRotationFromEulerRadians`
MakeRotationFromEulerDegrees<public>(LeftAxisAngle:float, UpAxisAngle:float, ForwardAxisAngle:float)<reads>:rotation = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- つまり **Left → Up → Forward の順に、どれも固定の軸まわり** に当てる。Verse で書くと `MakeRotationRadians(Left, L) * MakeRotationRadians(Up, U) * MakeRotationRadians(Forward, F)`。
- 各軸の正の向きは右ねじ（`MakeRotationRadians` と同じ）: +Left で Forward が下（-Up）へ、+Up で Forward が Left へ、+Forward で Left が Up へ。
- 角度は 360 度で巻き直さない（Up 360 度は `= IdentityRotation()` が false）。
- 読み戻しは [GetEulerRadians](../rotation/GetEulerRadians.md)。Up がちょうど ±90 度だと読み戻しで Left と Forward が失われる。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up 軸 90 度（Euler）で Forward を回す` → `fwd*rot={Forward = 0.000000, Left = 1.000000, Up = 0.000000} euler=(0.000000,90.000000,0.000000)`

## 注意点
- Up がちょうど ±90 度の回転は、[GetEulerDegrees](../rotation/GetEulerDegrees.md) で読み戻すと (0, ±90, 0) になり、元に戻らない。

## 例
```verse
using { /Verse.org/SpatialMath }

# Up 軸まわり 90 度（左を向く）
FaceLeft()<reads>:rotation = MakeRotationFromEulerDegrees(0.0, 90.0, 0.0)
```
