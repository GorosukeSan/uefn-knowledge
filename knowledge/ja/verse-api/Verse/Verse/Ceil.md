# Verse.Ceil

> 要約: Returns the smallest `int` that is greater than or equal to `Val`. Fails if `not IsFinite(Val)`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the smallest `int` that is greater than or equal to `Val`.
# Fails if `not IsFinite(Val)`.
Ceil<native><public>(Val:float)<decides><reads><predicts>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Ceil[1.2], Ceil[-1.2], NaN, 無限大` → `2,-1,nan:fail,inf:fail`

## 仕様
- `GetIntegerOrRuntimeError`: 丸めた値が `>= 2^63` か `< -2^63` なら実行時エラー `ErrRuntime_IntegerBoundsExceeded`（失敗ではない。`if` の中でも止まる）。範囲内なら int64 にする。Ceil / Floor / Round / Int の 4 つで同じ扱い。
- 受け付ける範囲: 丸めた結果が `-9223372036854775808`（-2^63）以上、`9223372036854775808.0`（2^63）未満。float で表せる 2^63 未満の最大値は `9223372036854774784.0`。
- `<reads>` が付いているのは宣言がそうなっているため。`<computes>` の関数からは呼べない。
- 有理数（`int / int`）を受け取る組み込みの `Ceil` もある（`Ceil(7/2) = 4`。丸かっこで呼ぶ。→ [Floor](Floor.md)）。

## 注意点
- 範囲外の有限の値は `<decides>` の失敗にならず、実行時エラーで止まる（Ceil / Floor / Round / Int 共通。片側だけ確認（実機、Int のみ））。大きな値が来うるときは `X > -9.0e18, X < 9.0e18` のように先に範囲を確かめてから呼ぶ。
- `Ceil[-0.5]` は 0（-0 にはならない。int に -0 は無い）。

## 例
```verse
using { /Verse.org/Simulation }

PagesFor(ItemCount:int, PerPage:int)<decides><transacts>:int =
    # 端数は切り上げる
    Ceil[ItemCount * 1.0 / (PerPage * 1.0)]
```
