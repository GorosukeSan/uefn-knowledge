# remove_item_result

> Summary: remove_item_result
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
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

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Inventory` | `Inventory<native><public>:inventory_component` | The inventory which the item was removed from. |
| `RemovedAmount` | `RemovedAmount<native><public>:int` | Total stack count of items removed as a result of this transaction. |
| `RemovedItems` | `RemovedItems<native><public>:[]entity` | Items that were removed from this inventory as a result of the transaction. |
| `ModifiedItem` | `ModifiedItem<native><public>:?tuple(entity, int)` | Item whose stack size changed as a result of the transaction. |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
