# rotation.GetEulerRadians

> 要約: Makes a `tuple(float, float, float)` with three elements: * *left axis* `rotation` in radians * *up axis* of `rotation` in radians * *forward axis* of `rotation` in radians using the conventions of `MakeRotationEulerRadians`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `tuple(float, float, float)` with three elements:
# * *left axis* `rotation` in radians
# * *up axis* of `rotation` in radians
# * *forward axis* of `rotation` in radians
# using the conventions of `MakeRotationEulerRadians`.
(Rotation:rotation).GetEulerRadians<native><public>()<reads><converges><predicts>:tuple(float, float, float)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `rotation` の値に対して `X.GetEulerRadians(...)` と呼ぶ

## 仕様
  - Left = `Atan2(2(YZ+WX), W²-X²+Y²-Z²)`（-π〜π）
  - Up = `-Asin(-2(XY-WZ))`（-π/2〜π/2）
  - Forward = `-Atan2(2(XZ+WY), W²+X²-Y²-Z²)`（-π〜π）
- [MakeRotationFromEulerRadians](../SpatialMath/MakeRotationFromEulerRadians.md) の逆（Left → Up → Forward の順に固定の軸まわりに当てた角度）。
- **ジンバルロックの扱いが無い**。Up がちょうど ±90 度のとき、Left と Forward の式が 0/0 に近くなり、どちらも 0 が返る。元の回転には戻らない（作り直すと Left と Forward の差・和の分だけずれる）。Up が 89.9999 度、89.999999 度なら正しく戻る。
- Up の範囲を超えた回転（例: Up 120 度）は (Left+180, 180-Up, Forward+180) の形で返る（(180, 60, -180)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Euler (0.3,0.2,0.1) の読み戻しと Yaw 90 度の GetEulerRadians()` → `roundtrip=(0.300000,0.200000,0.100000) yaw90=(0.000000,-1.570796,0.000000)`
- 片側だけ確認（v44.00 実機）: `別の API で見る: 前方ベクトルに当てた向き（Yaw 90 と Euler の Up 軸 +π/2）、Euler(0, ±π/2, 0) を YawPitchRoll で読む` → `fwd*Yaw90=(L=-1.000000,U=0.000000,F=0.000000) fwd*EulerUp(+pi/2)=(L=1.000000,U=0.000000,F=0.000000) | EulerUp(+pi/2) as ypr=(-90.000000,0.000000,0.000000) | EulerUp(-pi/2) readback=(0.000000,-1.570796,0.000000) as ypr=(90.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `別の入力: Yaw -90 / 45 度、Pitch 30 / Roll 30 度の GetEulerRadians と、度版 GetEulerDegrees` → `yaw-90=(0.000000,1.570796,0.000000) yaw45 rad=(0.000000,-0.785398,0.000000) yaw45 deg=(0.000000,-45.000000,0.000000) | pitch30=(-0.523599,0.000000,0.000000) roll30=(0.000000,0.000000,0.523599)`
- 確認済み（v44.00 実機、2 方向: 読み戻しと、度版・YawPitchRoll での読み）
- 確認済み（v44.00 実機、読んだ値で作り直した回転をベクトルに当てて一致）: `Euler・YPR（度 / ラジアン）の読み戻しで回転を作り直し、ベクトルに当てて比べる。IsFinite は NaN の回転でも` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## 注意点
- Yaw 90 度の回転は Up 軸まわりの角度が -π/2 になる（Yaw と符号が逆）。
- Up がちょうど ±π/2 の回転を読むと Left と Forward が 0 になり、情報が失われる。値を保存して作り直す用途では、回転そのもの（`rotation`）か軸と角度を保存する。
- 範囲は Left・Forward が -π〜π、Up が -π/2〜π/2。入れた角度がこの外だと、別の 3 つの数で返る。
- Yaw・Pitch・Roll とは順番も符号も違う（→ [GetYawPitchRollRadians](GetYawPitchRollRadians.md)）。

## 例
```verse
using { /Verse.org/SpatialMath }

ReadEuler(R:rotation)<reads>:tuple(float, float, float) = R.GetEulerRadians()
```
