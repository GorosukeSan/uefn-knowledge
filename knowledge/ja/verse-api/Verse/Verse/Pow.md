# Verse.Pow

> 要約: A の B 乗（float だけ。int 版は v43.12 時点では無い）。失敗しない。負の底に整数でない指数は NaN（`Pow(-8.0, 1.0/3.0) = NaN`）、`Pow(0.0, 0.0) = 1`、`Pow(1.0, NaN) = 1`、`Pow(NaN, 0.0) = 1`、`Pow(0.0, -1.0) = Inf`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns `A` to the power of `B`.
Pow<native><public>(A:float, B:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Pow(2,10), Pow(-8,1/3), Pow(0,0)` → `1024.000000 NaN 1.000000`

## 仕様
```cpp
double Pow(double X, double Exponent)
{
    // Verse defines Pow(1, NaN) = 1; not every libm does.
    if (X == 1.0) { return 1.0; }
    return FMath::Pow(uLang::CMath::Extensionalize(X), Exponent);
}
```
- 底が 1 なら指数によらず 1（NaN・Inf でも）。それ以外は C の `pow`。
- 底は `Extensionalize` で -0.0 → +0.0 にそろえられるので、`Pow(-0.0, -1.0)` は C の `pow` の -Inf ではなく **Inf**。
- あふれると Inf、小さすぎると 0（エラーにならない）。

## 注意点
- 負の数の 3 乗根は `Pow` では出ない。`Sgn(X) * Pow(Abs(X), 1.0 / 3.0)` とする。
- int の累乗は無いので、int の指数は `Pow(A, B * 1.0)`（int × float は float）か、ループで掛ける。

## 例
```verse
PowInt(A:float, B:int)<reads>:float = Pow(A, B * 1.0)
```
