# abstract

> 要約: そのままでは生成させたくない基底クラスを作りたい、というときの指定子`abstract`の使い方と、よく出るエラーを紹介します。
> 対象: UEFN v44.10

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

abstractでないclassに本体の無いメソッドを書くとV3591です。親の抽象メソッドを実装し忘れた、abstractでない子も、同じV3591になります。子も`<abstract>`にする場合は、実装しなくて大丈夫です。

| 書いたもの | 結果 |
|---|---|
| 実装側に`<override>`を付け忘れる | V3523 |
| 実装側でエフェクトを減らす（`<transacts>`→`<computes>`） | 通ります |
| 実装側でエフェクトを増やす（`<computes>`→`<transacts>`） | V3523、V3532、V3591が同時に出ます |
| 本体の無い親のメソッドを`(super:)F()`で呼ぶ | V3612 |
| `<abstract>`なclassを作る`<constructor>`関数 | V3571。子のclassの方に書きます |

## ほかの指定子との組み合わせ
`<abstract>`は子に引き継がれません。何も付けない子は、抽象メソッドを全部実装していれば、そのまま生成できます。

| 組み合わせ | 結果 |
|---|---|
| `<castable>`、`<unique>` | 付けられます |
| `<final>` | 付けられますが、継承も生成もできないclassになります |
| `<concrete>` | V3632 |
| `<concrete>`なclassを継承した子に付ける | V3632 |
| `component`を直接継承したclassに付ける | `<final_super>`も必要です（V3680） |

4行目で困りやすいのが`creative_device`と`entity`です。どちらも`<concrete>`なので、`class<abstract>(creative_device)`とは書けません。デバイスの共通部分は、interfaceか、デバイスがフィールドに持つ`<abstract>`なclassに分けてあげましょう。

開発中のUE6のコンパイラでは、4行目は通るように変わっています。

## ほかに知っておくこと
`<abstract>`なclassにも、デフォルト値の無いフィールドを置けます。値は、子を`square{Color := 1}`のように作るときに渡すか、子の側で`<override>`して決めます。

型としては普通に使えるので、引数や配列の型、`subtype(shape)`や`concrete_subtype(shape)`にも書けます。ただ、`concrete_subtype(shape)`に`shape`自身を入れるとV3509です。

親に本体があるメソッドは、子のoverrideから`(super:)F()`で呼べます。

公開した後に`<abstract>`を外しても互換性は保たれますが、付けると互換性がなくなります（[公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)）。

## 関連
[final](final.md) ／ [concrete](concrete.md) ／ [castable](castable.md) ／ [override](override.md) ／ [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
