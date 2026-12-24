# description_component
> 要約: entityに名前と説明を付けるcomponentです。アイテムの表示名や、コスメティックの説明に使われます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Presentation`

## 使いどころ
名前を画面に出す仕組みを自分で作る前に、まずこれを付けてください。標準のアイテムにも付いているので、同じ書き方で、標準の物と自作の物の名前をまとめて読めます。絵の方は[icon_component](../icon_component/README.md)です。

名前と説明は`message`型です。エディタの詳細パネルで入れるか、Verseから`set`します。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Presentation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

UnknownText<localizes>:message = "名前のない物"
RenamedText<localizes>(Owner:agent):message = "{Owner}の剣"

# text_block などに渡す名前を返す
ItemName(Item:entity)<reads>:message =
    if (Details := Item.GetComponent[description_component]):
        Details.Name
    else:
        UnknownText

# 拾った人の名前を付ける
RenameFor(Item:entity, Owner:agent):void =
    if (Details := Item.GetComponent[description_component]):
        set Details.Name = RenamedText(Owner)
```

`ItemName`は、名前の付いていないentityでも止まらないように、代わりの文を返しています。

## 動きと注意点
アイテムごとに派生クラスを作って`var Name<override>:message = 定数`と書くと、UEFNのビルドでエラーになりました（v43.10）。派生で名前を決めたい場合は、`OnAddedToScene`の中で`(super:)OnAddedToScene()`の後に`set Name = …`とします（[理由と例](../../../uefn/01_VerseLanguage/InheritanceAndOverride.md)の7）。

外したcomponentからも値は読めますが、`GetComponent`ではもう見つかりません（v44.00）。

## 宣言
```verse
# Component that holds the details for an entity, such as name and description.
description_component<native><public> := class<final_super>(component, has_description):
    var Name<override>:message = external {}

    var Description<override>:message = external {}

    var ShortDescription<override>:message = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Name` | `message` | 表示名。 |
| `Description` | `message` | 詳しい説明。 |
| `ShortDescription` | `message` | 短い説明。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnBeginSimulation`、`OnEndSimulation` | componentの始まりと終わりの処理。 |
