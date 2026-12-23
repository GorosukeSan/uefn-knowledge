# Verse.Ln

> 要約: 自然対数（0 は -inf、負は NaN）。Inf は Inf、NaN は NaN。失敗しない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the natural logarithm of `X`.
Ln<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Ln(e^2), Ln(0), Ln(-1)` → `2.000000 zero=-Inf neg=NaN`

## 仕様
- 0 と -0.0 は -Inf、負の値は NaN（失敗しない）。

## 注意点
- 失敗しないので、`Ln(0.0)` の -Inf がそのまま後の計算に流れる。必要なら結果を `IsFinite[]` で確かめる。

## 例
```verse
# 10 を底にした桁数の目安（X > 0）
Digits(X:float)<reads>:float = Log(10.0, X)
```
