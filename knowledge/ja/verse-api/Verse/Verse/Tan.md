# Verse.Tan

> 要約: 正接（ラジアン）。π/2 は float で正確に表せないため、`Tan(PiFloat / 2.0)` は Inf ではなく約 1.6e16。±Inf と NaN は NaN を返す（失敗しない）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the tangent of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`.
# Returns `NaN` if `not IsFinite[X]`.
Tan<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Tan(π/4)` → `1.000000`
- 確認済み（v44.00 実機、逆関数・定義の式との一致）: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 仕様
- 角度はラジアン。度からは `Deg * PiFloat / 180.0`。`PiFloat` は `/Verse.org/Verse` の定数（3.141592653589793…）。

## 注意点
- π/2 は float で正確に表せないので、`Tan(PiFloat / 2.0)` は Inf ではなく約 1.6e16 になる。

## 例
```verse
# 俯角と水平距離から高さ
HeightFromAngle(Dist:float, Radians:float)<reads>:float = Dist * Tan(Radians)
```
