# Verse.Sgn

> 要約: 符号を返す。int 版は -1 / 0 / 1、float 版は -1.0 / 0.0 / 1.0、NaN なら NaN。`Sgn(-0.0) = 0.0`、`Sgn(Inf) = 1.0`。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the sign of `Val`:
# * `1` if `Val > 0`
# * `0` if `Val = 0`
# * `-1` if `Val < 0`
Sgn<public>(Val:int)<computes><predicts>:int = external {}

# Returns the sign of `Val`:
# * `1.0` if `Val > 0.0`
# * `0.0` if `Val = 0.0`
# * `-1.0` if `Val < 0.0`
# * `NaN` if `Val = NaN`
Sgn<public>(Val:float)<computes><predicts>:float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Sgn(-5), Sgn(0), Sgn(2.5), Sgn(-0.0)` → `-1 0 1.000000 0.000000`
- 確認済み（v44.00 実機、符号 × 絶対値が元の値になること）: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 例
```verse
# 向きだけを取り出す（-1 / 0 / 1）
DirectionOf(Delta:int)<computes>:int = Sgn(Delta)
```
