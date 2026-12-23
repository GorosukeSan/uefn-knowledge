# Verse.Exp

> 要約: e の X 乗。X が約 709.78 を超えると Inf（失敗しない）、約 -745 より小さいと 0。NaN は NaN。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the natural exponent of `X`.
Exp<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Exp(1)` → `2.718282`
- 確認済み（v44.00 実機、逆関数・定義の式との一致）: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 例
```verse
# 指数減衰（Half は半減期）
Decay(T:float, Half:float)<reads>:float = Exp(-Ln(2.0) * T / Half)
```
