# float.IsAlmostZero

> 要約: `Abs(Val) <= AbsoluteTolerance` なら成功（許容差は絶対値、境界ちょうどは成功）。NaN は失敗。拡張関数なので `X.IsAlmostZero[Tol]` と呼ぶ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Succeeds if `Val` is within `AbsoluteTolerance` of `0.0`.
(Val:float).IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `float` の値に対して `X.IsAlmostZero(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `0.001 / 0.1 / 0.01 を許容差 0.01 で` → `ok fail edge=ok`

## 仕様
```verse
(Val:float).IsAlmostZero<public>(AbsoluteTolerance:float)<decides><computes><predicts>:void=
    Abs(Val) <= AbsoluteTolerance
```
- 負の許容差は常に失敗。`Inf.IsAlmostZero[Inf]` は成功（Inf <= Inf）。

## 例
```verse
ZeroCheck(X:float)<computes><decides>:void = X.IsAlmostZero[1.0e-6]
```
