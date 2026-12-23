# Verse.Log

> 要約: 底 B の対数 `Log(B, X)`（**底が先**）。中身は `Ln(X) / Ln(B)` なので、結果が整数になるはずでも誤差が出る（`Log(10.0, 1000.0)` は 2.9999999999999996 で、`Floor` すると 2）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the base `B` logarithm of `X`.
Log<public>(B:float, X:float)<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Log(10,1000), Log(2,8)` → `3.000000 3.000000`
- 確認済み（v44.00 実機、逆関数・定義の式との一致）: `Exp・Log を互いの逆関数と Pow で、双曲線・三角関数を定義の式で比べる` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## 仕様
```verse
Log<public>(B:float, X:float)<reads><predicts>:float :=
    return Ln(X) / Ln(B)
```
- 失敗しない。例外的な値は Ln と float の割り算の結果のまま: `Log(1.0, 5.0) = Inf`（0 で割る）、`Log(1.0, 1.0) = NaN`（0/0）、`Log(10.0, 0.0) = -Inf`、`Log(-2.0, 8.0) = NaN`、`Log(0.0, 8.0) = 0`（÷ -Inf。-0 は 0 と表示）。
- `<reads>` は Ln から来ている。

## 注意点
- 桁数を数える用途で `Floor[Log(10.0, X)]` とすると、10 のべき乗ちょうどで 1 小さくなることがある。整数の桁数は int のまま 10 で割って数えるか、結果に小さな値を足してから Floor する。
- 引数の順は `Log(底, 値)`。

## 例
```verse
Log10(X:float)<reads>:float = Log(10.0, X)
```
