# rotation.GetYawPitchRollDegrees

> 要約: Degrees version of `GetYawPitchRollRadians`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Degrees version of `GetYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollDegrees<native><public>()<reads><converges><predicts>:tuple(float, float, float)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `rotation` の値に対して `X.GetYawPitchRollDegrees(...)` と呼ぶ

## 仕様
- [MakeRotationFromYawPitchRollDegrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) と同じ向き（Yaw は Down 軸、Pitch は Right 軸まわり。Euler の Up・Left と符号が逆）。
- Pitch が 90 度を超える回転は (Yaw+180, 180-Pitch, Roll+180) の形で返る。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `YPR(30,20,10) / Yaw 200 / Identity の GetYawPitchRollDegrees()（範囲の丸め方）` → `mix=(30.000000,20.000000,10.000000) yaw200=(-160.000000,0.000000,0.000000) identity=(0.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `Pitch 90（ジンバルロック）と Pitch 120 の読み戻し` → `pitch90=(0.000000,90.000000,0.000000) pitch120=(180.000000,60.000000,-180.000000)`
- 片側だけ確認（v44.00 実機）: `境界の入力: Yaw 179 / 180 / 181 / -181 / 540 と Roll ±200 を作って GetYawPitchRollDegrees で読み戻す` → `yaw179=(179.000000,0.000000,0.000000) yaw180=(180.000000,0.000000,0.000000) yaw181=(-179.000000,0.000000,0.000000) yaw-181=(179.000000,0.000000,0.000000) yaw540=(180.000000,0.000000,0.000000) roll200=(0.000000,0.000000,-160.000000) roll-200=(0.000000,0.000000,160.000000)`
- 片側だけ確認（v44.00 実機）: `別の作り方と往復: 100 度を 2 回重ねた 200 度、ラジアン版（GetYawPitchRollRadians）、読んだ値で作り直した回転との距離` → `100x2 composed: ypr=(-160.000000,0.000000,0.000000) rebuiltDistance=0.000000 | radians twin (200deg): (-2.792527,0.000000,0.000000) | pitch120 readback (180.000000,60.000000,-180.000000) rebuiltDistance=0.000000`
- 確認済み（v44.00 実機、2 方向: 読み戻しと、読んだ値で作り直した回転との距離 0）
- 確認済み（v44.00 実機、読んだ値で作り直した回転をベクトルに当てて一致）: `Euler・YPR（度 / ラジアン）の読み戻しで回転を作り直し、ベクトルに当てて比べる。IsFinite は NaN の回転でも` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## 注意点
- Yaw・Roll は -180〜180 に正規化される（Yaw 200 は -160）。Pitch 120 は (Yaw 180, Pitch 60, Roll -180) として返る。
- Euler の読み戻し（[GetEulerDegrees](GetEulerDegrees.md)）と違い、Pitch ちょうど ±90 度でも作り直せば同じ回転になる。

## 例
```verse
using { /Verse.org/SpatialMath }

# 向いている方角（Yaw、-180〜180）
Heading(R:rotation)<reads>:float = R.GetYawPitchRollDegrees()(0)
```
