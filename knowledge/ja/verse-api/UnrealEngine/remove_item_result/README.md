# remove_item_result

> 要約: アイテム削除の結果を表すクラス。`Inventory`、削除量 `RemovedAmount`、削除されたアイテム、変更されたアイテムを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
remove_item_result<native><public> := class<epic_internal>:
    # The inventory which the item was removed from.
    Inventory<native><public>:inventory_component

    # Total stack count of items removed as a result of this transaction.
    RemovedAmount<native><public>:int

    # Items that were removed from this inventory as a result of the transaction.
    RemovedItems<native><public>:[]entity

    # Item whose stack size changed as a result of the transaction.
    ModifiedItem<native><public>:?tuple(entity, int)
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Inventory` | `Inventory<native><public>:inventory_component` | The inventory which the item was removed from. |
| `RemovedAmount` | `RemovedAmount<native><public>:int` | Total stack count of items removed as a result of this transaction. |
| `RemovedItems` | `RemovedItems<native><public>:[]entity` | Items that were removed from this inventory as a result of the transaction. |
| `ModifiedItem` | `ModifiedItem<native><public>:?tuple(entity, int)` | Item whose stack size changed as a result of the transaction. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
