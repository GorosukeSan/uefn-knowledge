# has_icon

> 要約: アイコンの画像を持っていることを表すインターフェースです。アイテム、アビリティ、報酬などの絵を、同じ関数で表示できるようになります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Assets`

## 使いどころ
画像を出す関数の引数をこの型にすると、次の物をどれでも渡せます。

- `entity`に付ける[icon_component](../icon_component/README.md)
- [ability](../../UnrealEngine/ability/README.md)
- 課金の[entitlement](../../UnrealEngine/entitlement/README.md)と[offer](../../UnrealEngine/offer/README.md)
- クエストの[quest_reward](../../UnrealEngine/quest_reward/README.md)、[quest_category](../../UnrealEngine/quest_category/README.md)、[has_quest_presentation](../../UnrealEngine/has_quest_presentation/README.md)

`entity`に絵を付けたいだけなら、`icon_component`を使います。

## 使い方
（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }

# 一覧に並べる正方形のアイコンを作る。Size は一辺の長さ
MakeListIcon<public>(Source:has_icon, Size:float):texture_block =
    texture_block:
        DefaultImage := Source.Icon
        DefaultDesiredSize := vector2{X := Size, Y := Size}
```

`MakeListIcon(Reward, 64.0)`のように使います。名前も並べるなら、[has_description](../has_description/README.md)の`MakeCaption`と組み合わせます。

表示した後で`Icon`を変えても、画面の絵はそのままです。`texture_block`の`SetImage`で入れ替えます。

## 宣言
```verse
# Interface that provides an icon.
has_icon<native><public> := interface:
    @editable
    # A texture used as the 2D visual representation of this entity (e.g. an icon or portrait).
    var Icon<public>:texture
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Icon` `@editable` | `texture` | 表す画像。 |

## 関連
- [has_description](../has_description/README.md)
