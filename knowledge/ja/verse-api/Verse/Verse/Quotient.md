# Verse.Quotient

> 要約: Returns the quotient `X/Y` as defined by Euclidean division, i.e.: * `Quotient[X/Y] = Floor[X/Y]` when `Y > 0` * `Quotient[X/Y] = Ceil[X/Y]` when `Y < 0` * `Quotient[X/Y] * Y + Mod[X,Y] = X` Fails if `Y = 0`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@rtfm_always_open
# Returns the quotient `X/Y` as defined by Euclidean division, i.e.:
# * `Quotient[X/Y] = Floor[X/Y]` when `Y > 0`
# * `Quotient[X/Y] = Ceil[X/Y]` when `Y < 0`
# * `Quotient[X/Y] * Y + Mod[X,Y] = X`
# Fails if `Y = 0`.
Quotient<native><public>(X:int, Y:int)<computes><decides><predicts>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Quotient[7,2], [-7,2], [1,0]` → `3 -4 div0=fail`

## 仕様
- `Quotient[X, Y] * Y + Mod[X, Y] = X` が常に成り立つ。

## 注意点
- 他の言語の整数除算（0 向き。`-7 / 3 = -2`）とは負の X で違う（Verse は `-3`）。
- Verse の `X / Y`（int どうし）は int ではなく有理数を返し、0 で割ると失敗する。int が欲しいときは `Floor(X / Y)`・`Ceil(X / Y)` か Quotient（→ [Floor](Floor.md)）。`Floor(7 / -3) = -3` だが `Quotient[7, -3] = -2` で、負の Y では結果が違う。

## 例
```verse
# 秒を「分」と「秒」に分ける
SplitSeconds(S:int)<computes><decides>:tuple(int, int) = (Quotient[S, 60], Mod[S, 60])
```
