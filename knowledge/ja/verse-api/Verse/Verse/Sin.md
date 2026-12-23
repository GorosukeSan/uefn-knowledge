# Verse.Sin

> 要約: 正弦（ラジアン）。値は -1〜1。±Inf と NaN は NaN を返す（失敗しない）。大きな値（1.0e300 など）でも引数を正しく縮めて計算する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the sine of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`.
# Returns `NaN` if `not IsFinite[X]`.
Sin<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Sin(π/2)` → `1.000000`

## 仕様
- 宣言のコメント: 有限でない入力（Inf・NaN）では NaN。
- 角度はラジアン。度からは `Deg * PiFloat / 180.0`。`PiFloat` は `/Verse.org/Verse` の定数（3.141592653589793…）。

## 注意点
- `Sin(PiFloat)` はちょうど 0 にならない。0 と比べるときは `IsAlmostZero` を使う（→ [IsAlmostZero](../float/IsAlmostZero.md)）。

## 例
```verse
SinDeg(Deg:float)<reads>:float = Sin(Deg * PiFloat / 180.0)
```
