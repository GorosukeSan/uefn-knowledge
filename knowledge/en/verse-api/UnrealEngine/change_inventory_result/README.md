# change_inventory_result

> Summary: Tells you which inventory an item moved from and to. It arrives on `ChangeInventoryEvent` of `item_component`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it to learn, from the item's side, that it was picked up or dropped. If `CurrentInventory` is `false`, nobody holds it now.

```verse
OnMoved(Result:change_inventory_result):void =
    if (Result.CurrentInventory?):
        Print("Picked up")
    else:
        Print("Left the inventory")
```

Moving an item to another inventory produced two events, not one: from the old one to none, then from none to the new one (v44.10). Code that expects both `PreviousInventory` and `CurrentInventory` to be set misses the move.

## Declaration
```verse
change_inventory_result<native><public> := class<epic_internal>:
    ItemComponent<native><public>:item_component

    PreviousInventory<native><public>:?inventory_component

    CurrentInventory<native><public>:?inventory_component
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ItemComponent` | `item_component` | The item that moved. |
| `PreviousInventory` | `?inventory_component` | The previous inventory, or `false`. |
| `CurrentInventory` | `?inventory_component` | The current inventory, or `false` outside any inventory. |
