# Verse.Cosh

> 要約: 双曲線余弦 cosh X = (e^X + e^−X) / 2。偶関数で、値は常に 1 以上。X が 711 以上または -711 以下で Inf になる。失敗も実行時エラーも起きない。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the hyperbolic cosine of `X`.
Cosh<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Cosh(1)` → `1.543081`
- 確認済み（v44.00 実機、逆関数・定義の式との一致）: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 例
```verse
# カテナリー曲線の高さ（A > 0）
CatenaryY(X:float, A:float)<reads>:float = A * Cosh(X / A)
```
