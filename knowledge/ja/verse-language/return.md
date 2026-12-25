# return

> 要約: 関数を途中で抜けて値を返したいときの`return`の使い方と、書くとエラーになる場所を紹介します。
> 対象: UEFN v44.00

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
| voidの関数で`return 3` | 警告V2002（値は捨てられる） |
| `return`の後ろに式 | 警告V2000 |
| タプルを返す`return (1, 2)` | OK（`return 1, 2`はV3534） |
| 関数の戻り値になる`for`、`race`、`rush`、`sync`や、呼び出しの引数の中 | V3534 |
| `if`の条件や`for`の括弧、`option{}`の中 | V3535 |
| 関数の外（classの`block:`の中や、初期値） | V3548（モジュールやclassの直下に`return`だけならV3560） |
| `spawn { return 1 }` / `branch:`の中 / `defer`の中 | V3551 / V3556 / V3566 |

`spawn`、`branch`、`defer`の中からは、外側の関数を抜けられません。`defer`や`branch`の中に`loop`を書いて、その中で`return`しても同じエラーです。また、`race`と`sync`の中の処理で`return`した場合も関数を抜けて、ほかの処理はキャンセルされます。

## 最後の式の中ではV3534

関数の最後に置いた式は、その値が戻り値になります。戻り値を作っている途中の式の中では`return`できないので、最後の`for`や`race`、`sync`の中に書くとV3534です。`race`の後ろに値を1つ置くと通ります。

```verse
WaitOrGiveUp()<suspends>:int =
    race:
        block:
            Sleep(1.0)
            return 1
        Sleep(5.0)
    0
```

`if`、`case`、`block`は例外で、最後の式でも中で`return`できます。voidの関数なら、`for`や`race`の中でもこのエラーは出ません。

## decidesの関数は末尾だけ

`<decides>`の関数は本体が失敗コンテキストなので、`return`は末尾の位置でしか書けません。末尾にある`case`の、`=>`の右側は大丈夫です。

途中の`if`で`return`するとV3535になります。elseの無い`if (X = 0) { return }`は、最後に置いてもV3535です。途中から返したい場合は、`if … then … else …`を最後の式にしてあげましょう。`<decides>`の無い関数なら、途中でも書けます。

`return Values[0]`のように、失敗する可能性がある式を返すこともできます。失敗したら関数の失敗になります。`<decides>`の無い関数ではV3512です。

また、失敗を返したいときは`return`ではなく、`false?`のように必ず失敗する式を書きます。詳しくは[failure](failure.md)を見てください。

## deferより先に値が決まる

戻り値は、`defer`が実行されるより先に決まります。`defer`の中で変数を書き換えても、返す値には反映されません（[defer](defer.md)）。

## 関連
- [loop](loop.md) / [break](break.md) / [decides](decides.md) / [failure](failure.md) / [race](race.md)
