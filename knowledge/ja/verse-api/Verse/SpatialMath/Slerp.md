# SpatialMath.Slerp

> 要約: Used to perform spherical linear interpolation between `From` (when `Ratio = 0.0`) and `To` (when `Ratio = 1.0`). Expects `0.0 <= Ratio <= 1.0`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Used to perform spherical linear interpolation between `From` (when `Ratio = 0.0`) and `To` (when `Ratio = 1.0`). Expects `0.0 <= Ratio <= 1.0`.
Slerp<native><public>(InitialRotation:rotation, FinalRotation:rotation, Ratio:float)<reads><converges><predicts>:rotation
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算

## 仕様
  - 2 つの四元数の内積が負なら Final の符号を反転して、**短い側（最短の弧）** を通る。そのため Identity → 270 度の回転の補間は、-90 度の向きに進む。
  - 内積の絶対値（半角の cos）が 0.9999 未満なら `sin((1-t)ω)/sin ω`・`sin(tω)/sin ω` で混ぜる。0.9999 以上（2 つの差が約 1.62 度未満）なら線形に混ぜて正規化する。
  - **Ratio は丸めない**。0〜1 の外では同じ弧を延ばした回転（外挿）になる。差が約 1.62 度未満のときは線形に混ぜるので、外挿の角度が比例しない。
  - Ratio が NaN だと四元数が NaN になり、正規化で恒等回転になる（失敗しない）。
- digest の説明は「`0.0 <= Ratio <= 1.0` を期待する」。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `0 度と Up 90 度の Slerp(0.5)` → `angle=45.000000 axis={Forward = 0.000000, Left = 0.000000, Up = 1.000000}`
- 確認済み（v44.00 実機、手計算したベクトルと、両端からの角距離の比）: `Slerp(A, B, 0.25) の向きを三角関数の手計算と比べ、A・B からの角距離の比も見る` → `vector=1 fromA=1 toB=1`

## 注意点
- 270 度のような「長い側」の回転へ補間しても、短い側（-90 度）を通る。長い側を回したいときは角度を分けて `MakeRotationDegrees` で作る。
- Ratio を 0〜1 の外にすると外挿になる。外挿したくないときは `Clamp(T, 0.0, 1.0)` を通す。
- 差がちょうど 180 度の 2 つの回転では、どちら回りになるかは四元数の符号で決まる。

## 例
```verse
using { /Verse.org/SpatialMath }

# 比率を 0..1 に収めてから補間する
SafeSlerp(A:rotation, B:rotation, T:float)<reads>:rotation =
    Slerp(A, B, Clamp(T, 0.0, 1.0))
```
