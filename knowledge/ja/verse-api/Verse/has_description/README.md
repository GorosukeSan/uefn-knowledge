# has_description

> 要約: 名前と説明の文を持っていることを表すインターフェースです。アイテムでもクエストでも、同じ関数で名前を表示できるようになります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Presentation`

## 使いどころ
名前を読む関数の引数をこの型にすると、次の物をどれでも渡せます。

- `entity`に付ける[description_component](../description_component/README.md)
- 課金の[entitlement](../../UnrealEngine/entitlement/README.md)と[offer](../../UnrealEngine/offer/README.md)
- クエストの[quest_reward](../../UnrealEngine/quest_reward/README.md)、[quest_category](../../UnrealEngine/quest_category/README.md)、[has_quest_presentation](../../UnrealEngine/has_quest_presentation/README.md)

`entity`に名前を付けたいだけなら、`description_component`を付ければ済みます。自分のクラスで継承するのは、`entity`ではないデータを同じ画面に並べたいときです。

## 使い方
（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Fortnite.com/UI }
using { /Verse.org/Presentation }

# 名前を上、短い説明を下に並べた部品を作る
MakeCaption<public>(Source:has_description):widget =
    stack_box:
        Orientation := orientation.Vertical
        Slots := array:
            stack_box_slot{Widget := text_block{DefaultText := Source.Name}}
            stack_box_slot{Widget := text_block{DefaultText := Source.ShortDescription}}
```

アイテムなら`if (Details := Item.GetComponent[description_component])`で取り出して`MakeCaption(Details)`、報酬なら`MakeCaption(Reward)`と渡します。

作った後に`Name`を`set`で変えても、画面の文字は変わりません。表示も変えるには、`text_block`の`SetText`を呼びます。

自分のクラスで継承するときは、3つとも値を決めます。1つでも抜けると、作る所でエラー3600になります。書き方は[entitlementのサンプル](../../UnrealEngine/entitlement/README.md)と同じです。

## 宣言
```verse
# Interface that provides descriptive names or text.
has_description<native><public> := interface:
    @editable
    # The display name of this entity.
    var Name<public>:message

    @editable
    # The full description of this entity.
    var Description<public>:message

    @editable
    # A shortened description of this entity.
    var ShortDescription<public>:message
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Name` `@editable` | `message` | 表示する名前。 |
| `Description` `@editable` | `message` | 詳しい説明。 |
| `ShortDescription` `@editable` | `message` | 一覧などに出す短い説明。 |

## 関連
- [has_icon](../has_icon/README.md)
