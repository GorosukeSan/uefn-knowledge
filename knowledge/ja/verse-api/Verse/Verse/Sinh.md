# Verse.Sinh

> 要約: 双曲線正弦 sinh X = (e^X − e^−X) / 2。奇関数。X が 711 以上（-711 以下）で結果があふれて Inf（-Inf）になる。失敗も実行時エラーも起きない。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the hyperbolic sine of `X`.
Sinh<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Sinh(1)` → `1.175201`
- 確認済み（v44.00 実機、逆関数・定義の式との一致）: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 例
```verse
# 有限の範囲に収まる X だけ Sinh を使う
SafeSinh(X:float)<reads>:float = Sinh(Clamp(X, -700.0, 700.0))
```
