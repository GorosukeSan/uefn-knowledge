# remove_item_query_event

> 要約: アイテム削除を拒否できる `scene_event`。インベントリからその祖先へ上向きに送られる。`Item`・`Inventory`・`Errors` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Can be used to veto item removal. Sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
remove_item_query_event<native><public> := class<epic_internal>(scene_event):
    Item<native><public>:item_component

    Inventory<native><public>:inventory_component

    var<private> Errors<native><public>:[]remove_item_error = external {}

    AddError<public>(Error:remove_item_error):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Item` | `Item<native><public>:item_component` |  |
| `Inventory` | `Inventory<native><public>:inventory_component` |  |
| `Errors` | `var<private> Errors<native><public>:[]remove_item_error = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddError](AddError.md) |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
