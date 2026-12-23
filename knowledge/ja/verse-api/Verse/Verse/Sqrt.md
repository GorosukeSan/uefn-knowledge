# Verse.Sqrt

> 要約: 平方根。負の値は NaN（失敗しない）。`Sqrt(-0.0) = 0.0`、`Sqrt(Inf) = Inf`、`Sqrt(NaN) = NaN`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the square root of `X` if `X >= 0.0`.
# Returns `NaN` if `X < 0.0`.
Sqrt<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Sqrt(9.0), Sqrt(-1.0)` → `3.000000 neg=NaN`

## 仕様
- 負の値は C の `sqrt` のとおり NaN（宣言のコメント「Returns `NaN` if `X < 0.0`」）。

## 注意点
- NaN は失敗にならず、そのまま後の計算に流れる。誤差で -1e-17 などになりうる値には `Sqrt(Max(X, 0.0))` とする。

## 例
```verse
SafeSqrt(X:float)<reads>:float = Sqrt(Max(X, 0.0))
```
