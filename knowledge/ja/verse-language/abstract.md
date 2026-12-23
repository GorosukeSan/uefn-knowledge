# abstract

> 要約: そのままでは生成させたくない基底クラスを作りたい、というときの指定子`abstract`の使い方と、よく出るエラーを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

shape := class<abstract>:
    # 子が必ず実装する
    Area()<computes>:int

square := class(shape):
    Side:int = 2

    Area<override>()<computes>:int =
        Side * Side

shape_demo_device := class(creative_device):
    # 基底の型で受ける
    Total(Shapes:[]shape)<transacts>:int =
        var Sum:int = 0
        for (Item : Shapes):
            set Sum += Item.Area()
        Sum

    OnBegin<override>()<suspends>:void =
        Print("total={Total(array{square{}, square{Side := 3}})}")
```

shapeは「図形」という共通の型で、面積を返すAreaだけを決めています。ただ、図形ごとに計算が違うので、shapeの側には中身を書きません。実際の計算は、子のsquareでオーバーライドしています。

Totalのように基底の型で受けておくと、squareでもほかの図形でも、同じ配列に入れて合計できます。敵の種類ごとに攻撃の中身を変えたい、といった場面でも同じ形が使えます。

## 書き方
```verse
# 断片
shape := class<abstract>:
    Area():int                 # 本体なし
```

`class<abstract>`にすると、本体の無いメソッドを書けるようになります。interfaceのメソッドは、指定子が無くても本体を省けます。

付けられるのはclassだけです。

| 場所 | 可否 |
|---|---|
| class | 付けられます |
| struct / interface | 付けられません（V3596） |
| 関数 | 付けられません（V3596。本体が無ければ、それが抽象メソッドです） |

## エラーになる所
`shape{}`のように`<abstract>`のclassをそのまま生成すると、V3571になります。

abstractでないclassに本体の無いメソッドを書くとV3591です。親の抽象メソッドを実装し忘れた非abstractの子も、同じV3591になります。子も`<abstract>`にする場合は、実装しなくて大丈夫です。

`<concrete>`との併用はV3632です。`<final>`との併用は書けますが、継承も生成もできないclassになります。

## ほかに知っておくこと
親に本体があるメソッドは、子のoverrideから`(super:)F()`で呼べます。

公開した後に`<abstract>`を外すのは互換ですが、付けるのは非互換です（[公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)）。

## 確認したこと
- ビルドで確認（v44.10）: `<final>`との併用が書けること。

## 関連
[final](final.md) ／ [concrete](concrete.md) ／ [castable](castable.md) ／ [override](override.md) ／ [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
