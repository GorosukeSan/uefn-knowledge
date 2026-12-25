# for

> 要約: 配列やmapを回すときの`for`の書き方と、結果が配列になる、降順に回らないといった迷いやすい所を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
for (X : Values):                  # 要素
for (I -> X : Values):             # インデックスと要素
for (K -> V : Table):              # map のキーと値
for (I := 0..3):                   # 範囲（両端を含む）
for (X : Values, X > 1, Y := Table[X]):   # 絞り込みと変数の定義
for (X : A, Y : B):                # 入れ子（左が外側）
for (I := 1..3, J := 1..I):        # 前で定義した名前を後ろの範囲に使う
for (Limit?, I := 1..3):           # 条件を先に書く
```

`for`は、配列、map、文字列、範囲`..`を順に回して、本体の値を集めた配列を返す式です。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

for_demo_device := class(creative_device):
    # 正の要素だけ 2 倍
    DoublePositive(Values:[]int)<transacts>:[]int =
        for (X : Values, X > 0):
            X * 2

    # インデックスで引けたものだけ集める
    Pick(Values:[]int, Indices:[]int)<transacts>:[]int =
        for (I : Indices, X := Values[I]):
            X

    OnBegin<override>()<suspends>:void =
        Doubled := DoublePositive(array{-1, 2, 3})
        Picked := Pick(Doubled, array{1, 5})
        for (I -> X : Picked):
            Print("{I}: {X}")
```

DoublePositiveは正の要素だけを2倍にし、Pickはインデックスで引けたものだけを集めます。存在しないインデックスは飛ばされるので、範囲外かどうかを先に調べる必要がありません。

括弧の中の条件や、失敗する可能性がある式で失敗した要素は飛ばされます。そのため、本体で要素を飛ばそうとせず、条件は括弧の中に書きましょう。

## 結果はいつも配列です

mapを回しても、結果はmapにはなりません。`[string]int`として返そうとするとV3510になります。

括弧の中の条件で要素が全部飛ばされても、`for`は失敗しません。結果が空の配列になるだけです。

## 範囲で回すとき

`0..3`は4要素、`5..5`は1要素です。両端を含むので、`0..A.Length`で配列を回すと1つ多くなってしまいます。

`3..0`は空で、降順には回りません。両端の値は、最初に1回だけ評価されます。

`for (I : 0..3)`、floatの範囲、`for`の外で変数に入れる範囲はV3552です。今のところ範囲を書けるのは`for`と[first](#最初の1つだけ欲しいとき)だけで、`sync(I := 1..3)`のように`sync` / `rush` / `race`を`for`と同じ形で書いてもV3552になります。

## 括弧の中でできること

| 括弧の中 | 結果 |
|---|---|
| `X : Values` | 配列、map、文字列、[generator](generator.md)の要素を取り出す |
| `I -> X : Values` / `K -> V : Table` | インデックスやキーも取り出す |
| `I := 0..3` / `I:int = 0..3` | 範囲を回す |
| `X > 1` / `Y := Table[X]` | 失敗した要素を飛ばす |
| `Y := X * 2` / `var T:int = X * 2` | 変数の定義。失敗しない式でもよい |
| `X := array{1, 2}`だけ | V3524。配列は`:`で回す |
| `X : Point`（タプル） / `X : MaybeInt`（option） | V3524 |
| `I -> X := 1..3` | V3546。範囲にインデックスは付けられない |
| `_ : Values` | V3514。使わなくても名前を付ける |
| 外側や同じ括弧の中にある名前を定義する | V3532 |
| `X : A, X > 0; X < 9` | V3547。`,`と`;`を混ぜない |

左から順に評価します。`for (Limit?, I := 1..3)`のように条件を先に書くと、回し始める前に調べて、失敗すれば空の配列になります。

`logic`で絞り込むときは`Flag?`と書いてください。`for (X : Values, Flag)`はエラーになりませんが、Flagが`false`でも要素は飛ばされません。

括弧の中は失敗コンテキストです。失敗した要素で行った`set`はロールバックされます。`set`を書くには、関数に`<transacts>`のエフェクトが必要です。指定子の無い関数には、これがデフォルトで含まれています。`<computes>`や`<reads>`の関数ではV3512になります。

括弧の中で定義した名前は、後ろの条件と本体で使えます。`for`の後で使おうとするとV3506です。`<suspends>`の関数は呼べません（V3512）。

`for (条件)`のように、回す対象を書かず条件だけにすることもできて、成功なら1要素、失敗なら0要素になります。

## 本体でできること

ふつうの関数では、本体は失敗コンテキストではないので、`B[X]`をそのまま書くとV3512です。

`<decides>`の関数や`if`の条件、`option{}`の中に書いた`for`なら、本体にも`B[X]`を書けます。ただし、本体で失敗すると、その要素が飛ばされるのではなく`for`全体が失敗して、それまでの要素で行った`set`も戻ります。

```verse
# 引けないインデックスは飛ばす
PickAny(Values:[]int, Indices:[]int)<transacts>:[]int =
    for (I : Indices, X := Values[I]) { X }

# 1 つでも引けなければ関数ごと失敗する
PickAll(Values:[]int, Indices:[]int)<transacts><decides>:[]int =
    for (I : Indices) { Values[I] }
```

本体では、`<suspends>`の関数も呼べます。1つの要素の処理が終わってから次の要素に進むので、同時に動かしたい場合は本体で[spawn](spawn.md)します。

`break`で`for`だけを抜けることはできません（V3581。`loop`の中の`for`に書いた場合は、外の`loop`を抜けます）。`return`を書くと関数ごと抜けます。ただし、`for`の配列がそのまま関数の戻り値になる位置では、本体の`return`はV3534です（voidの関数なら書けます）。

1行で書くときは、`for (X : A) do X * 2`か`for (X : A) { X * 2 }`です。`for (X : A): X * 2`はV3514になります。

## 最初の1つだけ欲しいとき

条件に合う最初の要素だけ欲しい場合は、`first`が使えます。括弧の中の書き方は`for`と同じで、配列ではなく、最初に条件がそろった要素の本体の値を返します。

```verse
FirstOver(Values:[]int, Limit:int)<transacts><decides>:int =
    first (X : Values, X > Limit):
        X
```

1つも見つからなければ失敗するので、`if`の条件など、失敗コンテキストの中で使います（外に書くとV3512）。本体で失敗した場合は、次の要素へは進まず`first`全体が失敗します。条件は括弧の中に書きましょう。

## 回る順番

mapは入れた順に回ります。文字列はUTF-8のバイト（`char`）ごとです。

回している配列やmapを本体で書き換えても、回る対象は開始時の値のままです。

## 関連
[loop](loop.md) ／ [array](array.md) ／ [map](map.md) ／ [generator](generator.md) ／ [do](do.md) ／ [if](if.md) ／ [failure](failure.md)
