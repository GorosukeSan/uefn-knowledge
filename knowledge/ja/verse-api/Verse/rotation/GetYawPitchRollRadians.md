# rotation.GetYawPitchRollRadians

> 要約: Makes a `tuple(float, float, float)` with three elements: * *yaw* of `rotation` in radians * *pitch* of `rotation` in radians * *roll* of `rotation` in radians using the conventions of `MakeRotationFromYawPitchRollRadians`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Makes a `tuple(float, float, float)` with three elements:
# * *yaw* of `rotation` in radians
# * *pitch* of `rotation` in radians
# * *roll* of `rotation` in radians
# using the conventions of `MakeRotationFromYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollRadians<public>()<reads><predicts>:tuple(float, float, float) = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `rotation` の値に対して `X.GetYawPitchRollRadians(...)` と呼ぶ

## 仕様
- [MakeRotationFromYawPitchRollDegrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) と同じ向き（Yaw は Down 軸、Pitch は Right 軸まわり。Euler の Up・Left と符号が逆）。
- Pitch が 90 度を超える回転は (Yaw+180, 180-Pitch, Roll+180) の形で返る。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `YPR(30,20,10 度) と YPR(0.5,-0.25,1.0 rad) の GetYawPitchRollRadians()` → `mix=(0.523599,0.349066,0.174533) radRoundtrip=(0.500000,-0.250000,1.000000)`
- 確認済み（v44.00 実機、読んだ値で作り直した回転をベクトルに当てて一致）: `Euler・YPR（度 / ラジアン）の読み戻しで回転を作り直し、ベクトルに当てて比べる。IsFinite は NaN の回転でも` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## 注意点
- ラジアンで入れても、内部では度で計算してからラジアンに戻すので、丸めの差が出ることがある。

## 例
```verse
using { /Verse.org/SpatialMath }

ReadYPR(R:rotation)<reads>:tuple(float, float, float) = R.GetYawPitchRollRadians()
```
