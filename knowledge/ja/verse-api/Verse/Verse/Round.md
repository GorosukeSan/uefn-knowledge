# Verse.Round

> 要約: Returns `Val` rounded to the nearest `int`. When the fractional part of `Val` is `0.5`, rounds to the nearest *even* `int` (per the IEEE-754 default rounding mode). Fails if `not IsFinite(Val)`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns `Val` rounded to the nearest `int`. When the fractional part of `Val` is `0.5`, rounds to the nearest *even* `int` (per the IEEE-754 default rounding mode).
# Fails if `not IsFinite(Val)`.
Round<native><public>(Val:float)<decides><reads><predicts>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Round の .5（0.5, 1.5, 2.5, -0.5, -1.5）` → `0.5:0 1.5:2 2.5:2 -0.5:0 -1.5:-2`

## 仕様
- `GetIntegerOrRuntimeError`: 丸めた値が `>= 2^63` か `< -2^63` なら実行時エラー `ErrRuntime_IntegerBoundsExceeded`（失敗ではない。`if` の中でも止まる）。範囲内なら int64 にする。Ceil / Floor / Round / Int の 4 つで同じ扱い。
- 受け付ける範囲: 丸めた結果が `-9223372036854775808`（-2^63）以上、`9223372036854775808.0`（2^63）未満。float で表せる 2^63 未満の最大値は `9223372036854774784.0`。
- `<reads>` が付いているのは宣言がそうなっているため。`<computes>` の関数からは呼べない。
- 偶数丸めの確認: 片側だけ確認（UEFN 実機）。

## 注意点
- 四捨五入（.5 は常に切り上げ）ではない。.5 を必ず上げたいときは `Floor[X + 0.5]`（負の値では向きに注意）。
- 範囲外の有限の値は `<decides>` の失敗にならず、実行時エラーで止まる（Ceil / Floor / Round / Int 共通。片側だけ確認（実機、Int のみ））。大きな値が来うるときは `X > -9.0e18, X < 9.0e18` のように先に範囲を確かめてから呼ぶ。
- 誤差で 2.9999999999999996 になった値も 3 になるので、計算結果を int に直すときは Floor / Int より Round が安全（→ [Floor](Floor.md)）。

## 例
```verse
SafeRound(X:float)<reads><decides>:int =
    X > -9.0e18
    X < 9.0e18
    Round[X]
```
