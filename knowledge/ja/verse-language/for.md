# for

> 要約: 配列やmapを回すときの`for`の書き方と、結果が配列になる、降順に回らないといった迷いやすい所を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
for (X : Values):                  # 要素
for (I -> X : Values):             # 添字と要素
for (K -> V : Table):              # map のキーと値
for (I := 0..3):                   # 範囲（両端を含む）
for (X : Values, X > 1, Y := Table[X]):   # 絞り込みと束縛
for (X : A, Y : B):                # 入れ子（左が外側）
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

    # 添字で引けたものだけ集める
    Pick(Values:[]int, Indices:[]int)<transacts>:[]int =
        for (I : Indices, X := Values[I]):
            X

    OnBegin<override>()<suspends>:void =
        Doubled := DoublePositive(array{-1, 2, 3})
        Picked := Pick(Doubled, array{1, 5})
        for (I -> X : Picked):
            Print("{I}: {X}")
```

DoublePositiveは正の要素だけを2倍にし、Pickは添字で引けたものだけを集めます。存在しない添字は飛ばされるので、範囲外かどうかを先に調べる必要がありません。

括弧の中の条件や、失敗する可能性がある式で失敗した要素は飛ばされます。そのため、本体で要素を飛ばそうとせず、条件は括弧の中に書きましょう。

## 結果はいつも配列です

mapを回しても、結果はmapにはなりません。`[string]int`として返そうとするとV3510になります。

`for`は失敗しない式なので、`<decides>`の関数の中でもそのまま書けます。

## 範囲で回すとき

`0..3`は4要素、`5..5`は1要素です。両端を含むので、`0..A.Length`で配列を回すと1つ多くなってしまいます。

`3..0`は空で、降順には回りません。両端の値は、最初に1回だけ評価されます。

`for (I : 0..3)`、floatの範囲、`for`の外で変数に入れる範囲はV3552です。今のところ範囲を書けるのは`for`だけで、`sync` / `rush` / `race`の反復形もV3552になります。

## 括弧の中でできること

括弧の中は失敗コンテキストです。失敗した要素で行った`set`は巻き戻ります。`set`を書くには、関数に`<transacts>`が必要です。

束縛した名前は、後ろの条件と本体で使えます。`for`の後で使おうとするとV3506です。`<suspends>`の関数は呼べません（V3512）。

`for (条件)`のように生成元を書かないこともできて、成功なら1要素、失敗なら0要素になります。

## 本体でできること

本体は失敗コンテキストではないので、`B[X]`をそのまま書くとV3512です。一方、`<suspends>`の関数は呼べます。

`break`で`for`だけを抜けることはできません（V3581。`loop`の中の`for`に書いた場合は、外の`loop`を抜けます）。`return`を書くと関数ごと抜けます。optionを回すこともできません（V3524）。

## 回る順番

mapは入れた順に回ります。文字列はUTF-8のバイト（`char`）ごとです。

回している配列やmapを本体で書き換えても、回る対象は開始時の値のままです。

## 確認したこと
- 確認済み（v44.10）: 2つの範囲は順に回り、mapは入れた順に回ること。フィルタで落ちた要素の`set`は戻ること。回している配列を書き換えても回数は変わらないこと。

## 関連
[loop](loop.md) ／ [array](array.md) ／ [map](map.md) ／ [generator](generator.md) ／ [do](do.md) ／ [if](if.md) ／ [failure](failure.md)
