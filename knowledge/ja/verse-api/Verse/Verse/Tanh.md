# Verse.Tanh

> 要約: 双曲線正接 tanh X = sinh X / cosh X。奇関数で、値は -1〜1。大きな |X| で ±1 に張りつき、Inf にはならない。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the hyperbolic tangent of `X`.
Tanh<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- v44.00: `Tanh(1)` → `0.761594`
- v44.00: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 例
```verse
# -1〜1 をなめらかに 0〜1 へ（X = 0 で 0.5）
Soft01(X:float)<reads>:float = (Tanh(X) + 1.0) / 2.0
```
