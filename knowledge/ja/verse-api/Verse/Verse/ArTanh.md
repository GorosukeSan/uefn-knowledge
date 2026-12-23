# Verse.ArTanh

> 要約: 逆双曲線正接。定義域は -1 < X < 1。`ArTanh(1.0) = Inf`、`ArTanh(-1.0) = -Inf`、|X| > 1 と ±Inf は NaN（失敗しない）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse hyperbolic tangent of `X` if `IsFinite(X)`.
ArTanh<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ArTanh(0.5), ArTanh(1)` → `0.549306 one=Inf`
- 確認済み（v44.00 実機、逆関数・定義の式との一致）: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 例
```verse
SafeArTanh(X:float)<reads>:float = ArTanh(Clamp(X, -0.999999, 0.999999))
```
