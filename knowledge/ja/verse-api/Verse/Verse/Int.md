# Verse.Int

> 要約: 0 方向へ切り捨てて int にする。NaN・無限大では失敗。int の範囲を超える有限の値は失敗ではなく実行時エラーでセッションが止まる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the `int` that equals `Val` without the fractional part.
# Fails if `not IsFinite(val)`.
Int<native><public>(Val:float)<decides><reads><predicts>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 確認済み（v43.12 実機）: `Int[1.0e30]` は**失敗しない**。「An unrecoverable Verse runtime error occurred: ErrRuntime_IntegerBoundsExceeded: A value does not fall inside the representable range of a Verse integer」でセッションの Verse がすべて止まる（`if` の中で呼んでも同じ。エディタにダイアログが出る）。
- 片側だけ確認（v44.00 実機）: `Int[1.9], Int[-1.9]` → `1,-1`

## 仕様
- `GetIntegerOrRuntimeError`: 丸めた値が `>= 2^63` か `< -2^63` なら実行時エラー `ErrRuntime_IntegerBoundsExceeded`（失敗ではない。`if` の中でも止まる）。範囲内なら int64 にする。Ceil / Floor / Round / Int の 4 つで同じ扱い。
- 受け付ける範囲: 丸めた結果が `-9223372036854775808`（-2^63）以上、`9223372036854775808.0`（2^63）未満。float で表せる 2^63 未満の最大値は `9223372036854774784.0`。
- `<reads>` が付いているのは宣言がそうなっているため。`<computes>` の関数からは呼べない。
- 0 の向きへ切り捨てる（小数部分を捨てる）。正の値では Floor、負の値では Ceil と同じ。

## 注意点
- `<decides>` だが、int に収まらない有限の値では失敗ではなく実行時エラーになる。大きな値が来うるときは、先に範囲を確かめてから呼ぶ（例: `if (X < 4.0e18, X > -4.0e18, I := Int[X])`。境界値そのものは v44.00 時点では未検証）。

## 例
```verse
Truncate(X:float)<reads>:int =
    if (X > -9.0e18, X < 9.0e18, I := Int[X]) then I else 0
```
