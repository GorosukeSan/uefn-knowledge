# remove_item_result

> 要約: アイテムが出ていった結果です。丸ごと出たのか、数だけ減ったのかを見分けられます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
`RemoveItem`が成功したときの値や、インベントリの`RemoveItemEvent`で受け取ります。減った数だけを知りたいなら`RemovedAmount`で足ります。

まとめて持つ物を一部だけ減らしたときは、`RemovedItems`が空で、`ModifiedItem`に「残ったアイテムと、減る前の数」が入ります。`RemovedItems`だけを見る処理では、この場合を見落とします。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Inventory` | `inventory_component` | 出ていった元のインベントリ。 |
| `RemovedAmount` | `int` | 減った数の合計。 |
| `RemovedItems` | `[]entity` | 丸ごと出たアイテム。 |
| `ModifiedItem` | `?tuple(entity, int)` | 数だけ減ったアイテムと、減る前の数。 |

## 関連
- [inventory_component.RemoveItem](../inventory_component/RemoveItem.md)
