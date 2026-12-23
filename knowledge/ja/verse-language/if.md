# if

> 要約: `if (Flag)`がエラーになる、条件が失敗した後の値はどうなるのか、といった`if`の決まりを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
if (A > 0) then 1 else 0           # 1 行
if (A > 0) { 1 } else { 0 }        # 波かっこ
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

DoubleFirstは、先頭の要素があれば2倍にして返し、空の配列なら0を返します。条件の中で`X := Values[0]`と束縛しているので、取り出せたかどうかの確認と受け取りが1回で済みます。

条件で束縛した名前を使えるのは、thenと、同じ条件の後ろの式だけです。elseや`if`の後で使おうとするとV3506になります。

## 条件には失敗する式が必要

失敗する可能性がある式が1つも無いと、V3513です。`if (true)`や、`logic`をそのまま書いた`if (Flag)`がこれに当たります。`logic`は`X?`の形で書きます。

条件は左から順に評価し、1つ失敗すると残りは評価しません。`or`は左が成功すると、右を評価しません。

## 条件が失敗すると元に戻ります

条件が失敗すると、条件の中の`set`は、配列やmapへのものも含めてすべて戻ります。条件で`set`するには、囲む関数が`<transacts>`である必要があります。

`or`では失敗した側だけが戻り、成功した側の変更は残ります。`not`の中の変更は、中が成功しても失敗しても残りません。

一方、thenやelseの中は失敗コンテキストではありません。thenの`set`は戻らず、`A[0]`をそのまま書くとV3512です。

## 条件で呼べない関数

`<suspends>`の関数は条件では呼べません（V3512）。thenの中では呼べます。

`<decides>`だけの関数もno_rollbackなので呼べません（[decides](decides.md)）。また、`G(A)`のように`<decides>`の関数を丸かっこで呼ぶとV3511です。

本体の無い`if (A > 0)`はV3100になります。

## 値を返すときの型

elseの無い`if`の値は`void`なので、`:int`の関数でそのまま返すとV3510です。

thenがint、elseがfloatの場合は型が`comparable`になり、これも`:int`で返すとV3510になります。thenとelseの型はそろえておきましょう。

## 確認したこと
- 確認済み（v44.00）: `if (set O.N = 1, set O.N += 10, O.N > 100) {}`の後、値は元のままであること。
- 確認済み（v44.10）: `else if`の連なりと、値を返す`if`が使えること。

## 関連
[failure](failure.md) ／ [decides](decides.md) ／ [case](case.md) ／ [then_else](then_else.md) ／ [logic](logic.md)
