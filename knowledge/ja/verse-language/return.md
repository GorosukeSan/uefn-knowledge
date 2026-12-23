# return

> 要約: 関数を途中で抜けて値を返したいときの`return`の使い方と、書くとエラーになる場所を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 最初の負の数を返す。無ければ 0
FirstNegative(A:[]int)<transacts>:int =
    for (X : A):
        if (X < 0) then return X
    0
```

配列の中から、最初の負の数を返す関数です。`for`の途中で見つかったら`return`するので、繰り返しごと関数を抜けて、残りは調べません。

もし最後まで見つからなければ、本体の最後の`0`が戻り値になります。`return`を書かない場合は、最後の式の値がそのまま返るというわけです。

## 書き方と結果

| 書いたもの | 結果 |
|---|---|
| 本体の最後の式 | 戻り値になる |
| `if (A > 0) then return 1`の次の行に`0` | 早く抜ける |
| voidの関数で値なしの`return` | OK |
| intの関数で値なしの`return` / 型の違う値 | V3510 |
| `return`の後ろに式 | 警告V2000 |
| 引数の中`G(return 1)` | V3534 |
| `if`の条件や`for`の括弧の中 | V3535 |
| `spawn { return 1 }` / `branch:`の中 / `defer`の中 | V3551 / V3556 / V3566 |

`spawn`、`branch`、`defer`の中からは、外側の関数を抜けられません。また、`race`と`sync`の腕の中で`return`した場合も関数を抜けて、他の腕はキャンセルされます。

## decidesの関数は末尾だけ

`<decides>`の関数は本体が失敗コンテキストなので、`return`は末尾の位置でしか書けません。末尾にある`case`の腕の中は大丈夫です。

途中の`if`で`return`するとV3535になります。途中から返したい場合は、`if … then … else …`を最後の式にしてあげましょう。`<decides>`ではない`<computes>`の関数なら、途中でも書けます。

また、失敗を返したいときは`return`ではなく、失敗する式を書きます。詳しくは[failure](failure.md)を見てください。

## deferより先に値が決まる

戻り値は、`defer`が実行されるより先に決まります。`defer`の中で変数を書き換えても、返す値には反映されません（[defer](defer.md)）。

## 確認したこと
- 確認済み（v44.00）: UEFNのセッションでも、`race`の腕の中の`return 3`は関数を抜けること。

## 関連
- [loop](loop.md) / [break](break.md) / [decides](decides.md) / [failure](failure.md) / [race](race.md)
