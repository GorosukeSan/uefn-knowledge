# add_item_result

> Summary: The outcome of adding an item. New entries and amounts added to an existing stack are listed separately.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
You get it as the success value of `AddItem` and on `AddItemEvent`. For stackable things such as ammo and materials, the entity you passed does not always go in as it is. If it merges into an existing stack, it appears in `ModifiedItems`, not `AddedItems`.

```verse
OnAdded(Result:add_item_result):void =
    for (Item : Result.AddedItems):
        Print("Went into a new slot")
    for:
        Changed : Result.ModifiedItems
        Stack := Changed(0).GetComponent[stackable_component]
    do:
        # Changed(1) is the amount before the change
        Print("Gained {Stack.StackSize - Changed(1)}")
```

## Declaration
```verse
add_item_result<native><public> := class<epic_internal>:
    # Items that were newly added to this inventory as a result of the transaction.
    AddedItems<native><public>:[]entity

    # Items whose stack size changed as a result of the transaction, and the previous stack size value.
    ModifiedItems<native><public>:[]tuple(entity, int)
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AddedItems` | `[]entity` | Entities that were newly added. |
| `ModifiedItems` | `[]tuple(entity, int)` | Items whose count changed, paired with the count before. |

## Related
- [inventory_component](../inventory_component/README.md)
