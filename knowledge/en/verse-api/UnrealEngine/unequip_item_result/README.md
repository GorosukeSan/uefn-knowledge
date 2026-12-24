# unequip_item_result

> Summary: Tells you which item stopped being equipped. It arrives on `UnequipItemEvent` of an inventory.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Pair it with [equip_item_result](../equip_item_result/README.md) to clean up displays or effects that last only while the item is out. An item is also unequipped when it leaves the inventory, so wait for `RemoveItemEvent` as well if you need to know it was let go.

The event also travels to the outer inventories. With nested inventories, one subscription on the outermost is enough.

## Declaration
```verse
unequip_item_result<native><public> := class<epic_internal>:
    Item<native><public>:entity
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Item` | `entity` | The entity that was unequipped. |

## Related
- [inventory_component](../inventory_component/README.md)
