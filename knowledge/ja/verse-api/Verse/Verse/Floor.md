# Verse.Floor

> 要約: Returns the largest `int` that is less than or equal to `Val`. Fails if `not IsFinite(Val)`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the largest `int` that is less than or equal to `Val`.
# Fails if `not IsFinite(Val)`.
Floor<native><public>(Val:float)<decides><reads><predicts>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Floor[1.8], Floor[-1.2]` → `1,-2`

## 仕様
- `GetIntegerOrRuntimeError`: 丸めた値が `>= 2^63` か `< -2^63` なら実行時エラー `ErrRuntime_IntegerBoundsExceeded`（失敗ではない。`if` の中でも止まる）。範囲内なら int64 にする。Ceil / Floor / Round / Int の 4 つで同じ扱い。
- 受け付ける範囲: 丸めた結果が `-9223372036854775808`（-2^63）以上、`9223372036854775808.0`（2^63）未満。float で表せる 2^63 未満の最大値は `9223372036854774784.0`。
- `<reads>` が付いているのは宣言がそうなっているため。`<computes>` の関数からは呼べない。
- 別に、有理数（`int / int` の結果）を受け取る組み込みの `Floor` がある。こちらは `Floor(7/2)` と丸かっこで呼ぶ。失敗するのは `/` の方（0 で割ったとき）。digest の Floor の宣言には載っていない。

## 注意点
- 負の値では Int（0 向き）と結果が違う（`Floor[-1.2] = -2`、`Int[-1.2] = -1`）。
- 計算誤差で整数のわずか下になった値は 1 小さくなる（`Floor[Log(10.0, 1000.0)] = 2`）。整数になるはずの値は Round を使う。
- int どうしの割り算を切り捨てたいときは float を通さず `Floor(A / B)`（有理数版）か [Quotient](Quotient.md)（割る数が負のとき向きが違う）を使う。
- 範囲外の有限の値は `<decides>` の失敗にならず、実行時エラーで止まる（Ceil / Floor / Round / Int 共通。片側だけ確認（実機、Int のみ））。大きな値が来うるときは `X > -9.0e18, X < 9.0e18` のように先に範囲を確かめてから呼ぶ。

## 例
```verse
# int の割り算を切り捨て（0 で割ったら 0）
Half(N:int)<computes>:int = if (H := Floor(N / 2)) then H else 0
```
