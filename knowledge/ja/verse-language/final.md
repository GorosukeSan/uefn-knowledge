# final

> 要約: このclassは継承させたくない、この値は子で変えられたくない、というときに使う`<final>`を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
limits := class<final>:       # 継承を禁止
    F<final>():int = 1        # override を禁止
    X<final>:int = 1          # 上書きを禁止
```

`<final>`は、継承、override、上書きを禁止する指定子です。class、メソッド、フィールドに付けられます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

limits := class<final>:
    # final のフィールドはデフォルト値が必要で、上書きできない
    Width<final>:int = 8
    Height<final>:int = 4
    Cells:int = Width * Height

    Name<final>()<computes>:string =
        "limits"

final_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Board := limits{}
        Print("{Board.Name()}={Board.Cells}")
```

盤面の大きさを`<final>`のフィールドにしています。アーキタイプや子classで書き換えられないので、WidthとHeightから計算するCellsがずれることはありません。

フィールドの初期値から参照できるのは、前に宣言した`<final>`のフィールドです。`<final>`でないフィールドを参照するとV3502になります。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| `class<final>` | 可 |
| class・interfaceのメソッド | 可（本体が必要） |
| classのフィールド、`var` | 可（デフォルト値が必要） |
| struct・interfaceの型そのもの、`a<final> := class:` | 不可（V3596） |
| モジュール直下の定義・関数 | 不可（V3674） |

classに付けるときは、名前側ではなく`class<final>`の位置に書きます。

## 破ったときのエラー

`class<final>`を継承するとV3569です。`<final>`のメソッドをoverrideするとV3568になり、interfaceのメソッドでも同じです。

`<final>`のフィールドをアーキタイプや子で上書きしてもV3568になります。また、デフォルト値の無い`<final>`フィールドや、本体の無い`<final>`関数はV3673です。

## persistableと公開後

`<persistable>`なclassには`<final>`が必須で、無いとUEFNのビルドでV3663になります。UEFNの外の型チェッカーは通るので注意してください。

公開した後で`<final>`を外すことはできますが、付けることはできません。継承させないclassには、公開前に付けておきましょう。

## 関連
[abstract](abstract.md) ／ [final_super](final_super.md) ／ [override](override.md) ／ [persistable](persistable.md) ／ [継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
