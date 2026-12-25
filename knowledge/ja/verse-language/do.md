# do

> 要約: `if`や`loop`に`do`を付けてエラーになった、というときのために、`do`が使える場所と書き方を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
for (X := 1..3) do X * 2          # 1 行
for:                              # for: と do: に分ける
    X := 1..3
    X <> 2
do:
    X
```

`do`は、`for`の本体を始める語です。`for (...) do 式`と1行で書く形と、`for:`と`do:`に分ける形があります。

`for (X := 1..3) do X * 2`は配列を返します。`for (...) do:`と書いた場合は、`for (...):`と同じ意味です。

1行で書くときは、`do`か波かっこが必要です。`for (X := 1..3): X * 2`のように`:`の後ろへ続けるとV3514になります。

最初の1つだけを取り出す[first](for.md#最初の1つだけ欲しいとき)でも、同じように`do`を使えます。

## 条件が多いとき
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

do_demo_device := class(creative_device):
    # 条件が多いときは for: と do: に分ける
    EvenDoubled()<transacts>:[]int =
        for:
            X := 1..10
            Mod[X, 2] = 0
        do:
            X * 2

    OnBegin<override>()<suspends>:void =
        Print("count={EvenDoubled().Length}")
```

`for:`の形では、要素の取り出しと絞り込みの条件を1行ずつ書いて、`do:`の下に本体を書きます。条件が増えてきたら、こちらの形にすると1行に1つずつ並べられます。

`do:`を書き忘れてもコンパイルは通り、本体のつもりで書いた行まで条件として扱われるので注意してください。

## ifやloopには付きません

`if (条件) do`、`loop do:`、`block do:`はV3100、`case (X) do:`はV3102になります。`for:`の無い単独の`do:`も、V3100かV3102です。

`while`のつもりで使いたくなるかもしれませんが、v44.10時点で`while`はありません。

## 関連
[for](for.md) ／ [loop](loop.md) ／ [then_else](then_else.md) ／ [block](block.md)
