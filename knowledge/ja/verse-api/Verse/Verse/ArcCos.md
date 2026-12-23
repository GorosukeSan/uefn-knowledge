# Verse.ArcCos

> 要約: Returns the inverse cosine (arccosine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse cosine (arccosine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
ArcCos<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- v44.00: `ArcCos(1), ArcCos(-1)` → `0.000000 3.141593`
- v44.00: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 仕様
- NaN は 2 つの比較がどちらも偽になるので 1.0 として扱われ、`ArcCos(NaN) = 0` になる。

## 注意点
- 内積から角度を出すとき（`ArcCos(Dot(A, B))`）、誤差で 1.0000000000000002 になっても NaN にはならない（切り詰められる）。ただし将来の変更に備えて `Clamp` を挟む方が安全。
- NaN が 0 に化ける。

## 例
```verse
# 誤差ではみ出しても NaN と 0 を取り違えないよう、先に範囲へ収める
AngleBetween(CosValue:float)<reads>:float = ArcCos(Clamp(CosValue, -1.0, 1.0))
```
