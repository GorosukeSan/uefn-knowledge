# if

> 要約: `if (Flag)`がエラーになる、条件が失敗した後の値はどうなるのか、といった`if`の決まりを紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
if (A > 0) then 1 else 0           # 1 行
if (A > 0) { 1 } else { 0 }        # 波かっこ。1 行の if (A > 0): 1 は V3100
if (A > 0):                        # インデント
    ...
else if (A < 0):
    ...
if:                                # 条件を 1 行ずつ書く
    X := Values[0]
    X > 0
then:
    ...
```

`if`は、条件の中の失敗する可能性がある式がすべて成功したらthen、どれかが失敗したらelseを実行します。値を返す式としても使えます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

if_demo_device := class(creative_device):
    # 先頭の要素を 2 倍、空なら 0
    DoubleFirst(Values:[]int):int =
        if (X := Values[0]) then X * 2 else 0

    Grade(Score:int):string =
        if (Score >= 80):
            "A"
        else if (Score >= 50):
            "B"
        else:
            "C"

    OnBegin<override>()<suspends>:void =
        Print(Grade(DoubleFirst(array{30})))
```

DoubleFirstは、先頭の要素があれば2倍にして返し、空の配列なら0を返します。条件の中で`X := Values[0]`と変数に入れているので、取り出せたかどうかの確認と受け取りが1回で済みます。

条件で定義した名前を使えるのは、thenと、同じ条件の後ろの式だけです。elseや`else if`の条件、`if`の後で使おうとするとV3506になります。

## 条件には失敗する可能性がある式が必要

失敗する可能性がある式が1つも無いと、V3513です。`if (true)`や、`logic`をそのまま書いた`if (Flag)`がこれに当たります。`logic`は`X?`の形で書きます。

気を付けたいのが、`logic`をほかの条件と並べたときです。`if (A > 0, Flag)`は`A > 0`があるのでコンパイルが通り、Flagが`false`でもthenに進みます。ここも`Flag?`と書いてください。

条件は左から順に評価し、1つ失敗すると残りは評価しません。`or`は左が成功すると、右を評価しません。

条件の中で変数を定義するときは、書き方で結果が変わります。

| 書いたもの | 結果 |
|---|---|
| `if (X := A[0], X > 1)` | OK |
| `if (X := A[0] or A[1])` | OK。先に成功した側の値がXに入る |
| `if (X := A[0] and X > 1)` | V3502。`,`で区切る |
| `if ((X := A[0]) or (X := A[1]))` | thenでXを使うとV3506 |
| `if (not (X := A[0]))` | thenでXを使うとV3506 |
| 外側にある名前で`if (X := A[0])` | V3532。別の名前にする |

## 条件が失敗すると元に戻ります

条件が失敗すると、条件の中の`set`は、配列やmapへのものも含めてすべて戻ります。条件で`set`するには、囲む関数に`<transacts>`のエフェクトが必要です。指定子の無い関数には、これがデフォルトで含まれています。`<computes>`や`<reads>`の関数ではV3512になります。

`or`では失敗した側だけが戻り、成功した側の変更は残ります。`not`の中の変更は、中が成功しても失敗しても残りません。

一方、thenやelseの中は失敗コンテキストではありません。thenの`set`は戻らず、`A[0]`をそのまま書くとV3512です。

ただし、`<decides>`の関数の中のように、`if`そのものが失敗コンテキストの中にあれば、thenやelseにも`A[0]`を書けます。そこで失敗すると、elseに移るのではなく、外側の失敗になります。

## 条件で呼べない関数

`<suspends>`の関数は条件では呼べません（V3512）。thenの中では呼べます。

`<decides>`だけを付けた関数も呼べません（V3512）。`<transacts>`か`<computes>`も一緒に付ければ呼べます（[decides](decides.md)）。また、`G(A)`のように`<decides>`の関数を丸かっこで呼ぶとV3511です。

本体の無い`if (A > 0)`はV3100になります。

## 値を返すときの型

elseの無い`if`の値は`void`なので、`:int`の関数でそのまま返すとV3510です。

thenがint、elseがfloatの場合は型が`comparable`になり、これも`:int`で返すとV3510になります。thenとelseの型はそろえておきましょう。`else if`で終わって最後のelseが無いときも、同じ理由でV3510です。

elseに`return`や`break`を書いた場合は、その側は値を返さないので、thenの型がそのまま`if`の型になります。取り出せなければ先に抜ける、という形が1行で書けます。

```verse
FirstPlusOne(Values:[]int):int =
    X := if (Y := Values[0]) then Y else return -1
    X + 1
```

`if`の結果は変数ではなく値なので、`set (if (C?) then A else B) = 9`と書いても、AやBは変わりません。thenとelseの中でそれぞれ`set`しましょう。

## 関連
[failure](failure.md) ／ [decides](decides.md) ／ [case](case.md) ／ [then_else](then_else.md) ／ [logic](logic.md)
