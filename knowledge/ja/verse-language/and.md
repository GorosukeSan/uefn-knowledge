# and

> 要約: 2つの条件が両方成り立つときだけ先へ進みたい、というときの`and`の使い方です。`&&`と書いたり、logicにそのまま使ったりするとエラーになります。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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
        # カンマ区切りなら束縛を本体で使える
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

SumFirstTwoのように、取り出した値を本体で使いたい場合は、`and`ではなく`if (A, B):`のようにカンマで並べます。`and`の中で束縛した名前は本体で使えず、`(X := A[0]) and (Y := A[1])`と書いてXやYを使うとV3506になります。

## 書き方
```verse
# 断片
式A and 式B
```

左右とも、失敗する可能性がある式が必要です。`1 and 2`はV3513になります。`A:logic`の場合も`A and B`ではダメで、`A? and B?`のように`?`を付けてあげます。

結びつきは`or`より強く、3つ以上つなげて書くこともできます。

## エラーになる所
式全体が失敗する可能性があるので、失敗コンテキストの外で使うとV3512です。

ほかの言語の癖で`&&`と書くと、V3100になります。また、andは定義の名前にも使えません（V3514）。

## 確認したこと
- 確認済み（v44.10）: 左右を順に評価して値が右の値になることと、左が失敗したら右は評価されないこと。

## 関連
[or](or.md) ／ [not](not.md) ／ [logic](logic.md) ／ [if](if.md) ／ [failure](failure.md) ／ [ControlFlowPitfalls](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
