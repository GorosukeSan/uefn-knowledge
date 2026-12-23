# Verse.Mod

> 要約: 整数の余りを返す（ユークリッド除算）。結果は常に `0 <= 余り < |Y|`（`Mod[-7, 3] = 2`、`Mod[7, -3] = 1`、`Mod[-7, -3] = 2`）。[Quotient](Quotient.md) と組で `X = Quotient[X,Y] * Y + Mod[X,Y]`。Y = 0 なら失敗。`Mod[-2^63, -1]` は失敗ではなく実行時エラー `ErrRuntime_IntegerOverflow`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@rtfm_always_open
# Returns the remainder of `X/Y` as defined by Euclidean division, i.e.:
# * `Mod[X,Y] = X - Quotient(X/Y)*Y`
# * `0 <= Mod[X,Y] < Abs(Y)`
# Fails if `Y=0`.
Mod<native><public>(X:int, Y:int)<computes><decides><predicts>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Mod[7,3], [-7,3], [7,-3], [1,0]` → `1 2 1 div0=fail`

## 仕様
- 符号の規則は Y の符号によらず「余りは 0 以上」。C / C++ / C# の `%`（X の符号に従う）とも、Python の `%`（Y の符号に従う）とも違う。
- `<computes>`（純粋）。float 版の Mod は v43.12 時点では無い。

## 注意点
- 配列の添字を巻き戻すとき（`Mod[I - 1, N]`）に負にならないので、そのまま添字に使える。
- 正の Y で使う限り数学の mod と同じ。負の Y では「Y の符号に従う」言語の mod と結果が違う（`Mod[7, -3]` は 1。Python なら -2）。

## 例
```verse
WrapIndex(I:int, N:int)<computes><decides>:int = Mod[I, N]
# WrapIndex[-1, 5] = 4
```
