# equip_item_query_event

> 要約: アイテム装備時に使う `scene_event`で、装備を拒否（拒否権の行使）できる。`Item` と `Errors` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# When equipping an item, 'equip_item_query_event' can be used to veto the equip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
equip_item_query_event<native><public> := class(scene_event):
    Item<native><public>:item_component

    var<private> Errors<native><public>:[]equip_item_error = external {}

    AddError<public>(Error:equip_item_error):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Item` | `Item<native><public>:item_component` |  |
| `Errors` | `var<private> Errors<native><public>:[]equip_item_error = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddError](AddError.md) |  |
