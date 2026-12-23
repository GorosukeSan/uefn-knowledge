# Verse.IsAlmostEqual

> 要約: `Abs(Val1 - Val2) <= AbsoluteTolerance` なら成功。許容差は**絶対値**（相対誤差ではない）で、境界ちょうどは成功。NaN が絡むと失敗。`IsAlmostEqual[Inf, Inf, 1.0]` も失敗（Inf - Inf = NaN）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Succeeds if `Val1` and `Val2` are within `AbsoluteTolerance` of each other.
IsAlmostEqual<public>(Val1:float, Val2:float, AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(1.0, 1.005) / (1.0, 1.1) を許容差 0.01 で` → `ok fail`

## 仕様
```verse
IsAlmostEqual<public>(Val1:float, Val2:float, AbsoluteTolerance:float)<decides><computes><predicts>:void=
    Abs(Val1 - Val2) <= AbsoluteTolerance
```
- 許容差の既定値は無い（毎回渡す）。負の許容差は常に失敗。許容差 0 は「ちょうど等しい」と同じ。許容差 Inf は NaN 以外すべて成功。
- 大きな値どうしでは差が許容差を超えやすい（`1.0e10` と `1.0e10 + 1.0` は 0.01 で失敗）。値の大きさに合わせて許容差を決める。

## 注意点
- 境界ちょうどの値は 10 進で書いた数が float で表せないと外れる（`1.0` と `1.01` は 0.01 では失敗）。許容差には余裕を持たせる。
- `Inf` どうしは等しいとみなされない（`=` では `Inf = Inf` が成り立つ）。

## 例
```verse
Near(A:float, B:float)<computes><decides>:void = IsAlmostEqual[A, B, 0.001]
```
