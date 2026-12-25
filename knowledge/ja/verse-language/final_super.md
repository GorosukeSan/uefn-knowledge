# final_super

> 要約: 自作のcomponentを作ったらV3680になった、というときに必要な`<final_super>`を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
health_component := class<final_super>(component):
```

`component`を直接継承するclassには、`<final_super>`が必須です。付け忘れるとV3680になります。

`<abstract>`な基底classを`component`から作るときも、同じように必要です。`entity`や`tag`を継承するclassには要りません。

`<final_super>`は、「このクラスは基底の直接の子で、間に別のクラスを後から挟まない」ということを決めておく指定子です。継承を禁止するものではありません。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

health_component := class<final_super>(component):
    Limit:int = 100

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("limit={Limit}")

# さらに派生するのは通る
armored_health_component := class(health_component):
    Armor:int = 10
```

health_componentをさらに継承して、防具の値を足したarmored_health_componentを作っています。このような派生はそのまま通ります。`component`を直接継承していないので、子には`<final_super>`が無くてもよく、重ねて付けても大丈夫です。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| 親を持つclass、interfaceを実装するclass | 可 |
| 親もinterfaceも無いclass | 不可（V3679） |
| struct、interface | 不可（V3596） |
| 名前の側（`a<final_super> := class(component):`） | 不可（V3596）。`class<final_super>`と書きます |

componentに限らず、自作の基底classやinterfaceを基底にした場合も使えます。

`<abstract>`や`<final>`とも一緒に付けられます。それ以上継承させたくないcomponentなら、`class<final_super><final>(component):`と書きます。

型を受け取るcomponent（`my_component(t:type) := class<final_super>(component):`）は、V3678になります。`<final_super>`ではなく、`component`に付いている`<castable>`が原因です。回避する書き方は[castable](castable.md)にまとめています。

## 公開後は外せません

公開した後は、`<final_super>`を外すことも、親を変えることもできません。

`<final_super>`は、Scene Graphの「1つのentityに付けられるのは、`component`を直接継承したclassごとに、派生も含めて1つだけ」という判定に使われています（[継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)）。

## 関連
[final](final.md) ／ [castable](castable.md) ／ [abstract](abstract.md) ／ [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
