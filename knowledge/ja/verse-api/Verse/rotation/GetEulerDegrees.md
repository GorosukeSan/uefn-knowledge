# rotation.GetEulerDegrees

> 要約: Degrees version of `GetEulerRadians`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `GetEulerRadians`.
(Rotation:rotation).GetEulerDegrees<public>()<reads><predicts>:tuple(float, float, float) = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `rotation` の値に対して `X.GetEulerDegrees(...)` と呼ぶ

## 仕様
  - Left = `Atan2(2(YZ+WX), W²-X²+Y²-Z²)`（-π〜π）
  - Up = `-Asin(-2(XY-WZ))`（-π/2〜π/2）
  - Forward = `-Atan2(2(XZ+WY), W²+X²-Y²-Z²)`（-π〜π）
- [MakeRotationFromEulerRadians](../SpatialMath/MakeRotationFromEulerRadians.md) の逆（Left → Up → Forward の順に固定の軸まわりに当てた角度）。
- **ジンバルロックの扱いが無い**。Up がちょうど ±90 度のとき、Left と Forward の式が 0/0 に近くなり、どちらも 0 が返る。元の回転には戻らない（作り直すと Left と Forward の差・和の分だけずれる）。Up が 89.9999 度、89.999999 度なら正しく戻る。
- Up の範囲を超えた回転（例: Up 120 度）は (Left+180, 180-Up, Forward+180) の形で返る（(180, 60, -180)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `YPR(30,20,10) の GetEulerDegrees() と Euler(40,25,15) の読み戻し` → `mix=(-24.944586,-26.165762,10.475038) roundtrip=(40.000000,25.000000,15.000000)`
- 確認済み（v44.00 実機、読んだ値で作り直した回転をベクトルに当てて一致）: `Euler・YPR（度 / ラジアン）の読み戻しで回転を作り直し、ベクトルに当てて比べる。IsFinite は NaN の回転でも` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## 注意点
- Up がちょうど ±90 度の回転は (0, ±90, 0) で返り、作り直すと別の回転になる。
- Yaw・Pitch・Roll の読み戻し（[GetYawPitchRollDegrees](GetYawPitchRollDegrees.md)）はジンバルロックを扱い、作り直せば同じ回転に戻る。

## 例
```verse
using { /Verse.org/SpatialMath }

ReadEuler(R:rotation)<reads>:tuple(float, float, float) = R.GetEulerDegrees()
```
