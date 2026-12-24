# remove_item_result

> Summary: The outcome of removing an item. It tells you whether the whole item left or only its count went down.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
You get it as the success value of `RemoveItem` and on `RemoveItemEvent` of the inventory. If you only need how many left, `RemovedAmount` is enough.

When only part of a stack is removed, `RemovedItems` is empty and `ModifiedItem` holds the remaining item and the count before. Code that looks only at `RemovedItems` misses this case.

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
| Field | Type | Description |
| --- | --- | --- |
| `Inventory` | `inventory_component` | The inventory it left. |
| `RemovedAmount` | `int` | Total number removed. |
| `RemovedItems` | `[]entity` | Items that left entirely. |
| `ModifiedItem` | `?tuple(entity, int)` | The item whose count went down, with the count before. |

## Related
- [inventory_component.RemoveItem](../inventory_component/RemoveItem.md)
