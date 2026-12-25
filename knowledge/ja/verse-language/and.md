# and

> 要約: 2つの条件が両方成り立つときだけ先へ進みたい、というときの`and`の使い方です。`&&`と書いたり、logicにそのまま使ったりするとエラーになります。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

range_demo_device := class(creative_device):
    # 両方の条件が成り立つときだけ成功
    InRange(Value:int)<computes><decides>:void =
        Value >= 0 and Value <= 100

    SumFirstTwo(Values:[]int):int =
        # カンマ区切りなら、取り出した値を本体で使える
        if (X := Values[0], Y := Values[1]):
            X + Y
        else:
            0

    OnBegin<override>()<suspends>:void =
        if (InRange[50]):
            Print("sum={SumFirstTwo(array{1, 2})}")
```

InRangeは、0以上と100以下の両方が成り立つときだけ成功する関数です。`and`は左右の失敗する可能性がある式がどちらも成功したら成功し、値は右の式の値になります。

左が失敗した時点で、右は評価されません。

SumFirstTwoのように、取り出した値を本体で使いたい場合は、`and`ではなく`if (A, B):`のようにカンマで並べます。`(X := A[0]) and X > 0`のように、左で定義した名前を右で使うことはできます。ですが、`and`の中で定義した名前は本体で使えず、`(X := A[0]) and (Y := A[1])`と書いてXやYを使うとV3506になります。

## 書き方
```verse
式A and 式B
```

左には、失敗する可能性がある式が必要です。`1 and 2`や`2 and A[0]`はV3513になります。右は失敗しない式でも構いません。`A[0] = 1 and 2`は、左が成功すると2になります。`A:logic`の場合も`A and B`ではダメで、`A? and B?`のように`?`を付けてあげます。

結びつきは`or`より強く、3つ以上つなげて書くこともできます。

## エラーになる所
式全体が失敗する可能性があるので、`if`の条件のような[失敗コンテキスト](failure.md)の外で使うとV3512です。

`(L? and 1) or 2`のように、右に代わりの値を付けると、外でも書けるようになります。

ほかの言語の癖で`&&`と書くと、V3100になります。また、andは定義の名前にも使えません（V3514）。

## 関連
[or](or.md) ／ [not](not.md) ／ [logic](logic.md) ／ [if](if.md) ／ [failure](failure.md) ／ [制御構文の落とし穴](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
