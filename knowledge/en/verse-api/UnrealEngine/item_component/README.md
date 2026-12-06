# item_component

> Summary: Anything using this component should be considered an item. Required to interact with inventories.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Anything using this component should be considered an item. Required to interact with inventories.
item_component<native><public> := class<final_super>(component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ChangeInventoryEvent` | `ChangeInventoryEvent<native><final><public>:listenable(change_inventory_result) = external {}` | Broadcast when this item changes inventory. |
| `ChangeEquippedEvent` | `ChangeEquippedEvent<native><final><public>:listenable(change_equipped_result) = external {}` | Broadcast when this item is equipped or unequipped. |
| `Categories` `@editable` | `Categories<native><public>:[]item_category = external {}` | Add one or more category instances to help define and organize this item. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [GetParentInventory](GetParentInventory.md) | Returns the inventory_component this item currently resides in. Fails if it cannot find a valid parent inventory. |
| [IsEquipped](IsEquipped.md) | Succeeds if this item is considered currently within an inventory and equipped. |
| [Equip](Equip.md) | Attempts to equip this item within the inventory it is currently in. Fails if not in an inventory or if equip_item_query |
| [Unequip](Unequip.md) | Attempts to unequip this item. Fails if not in an inventory, not currently equipped or if unequip_item_query_event conta |
| [Drop](Drop.md) | Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the worl |
| [PickUp](PickUp.md) | Fails if this item is already in an inventory, or the inventory cannot accept the item. |
| [CanEquip](CanEquip.md) (extension) |  |
| [CanUnequip](CanUnequip.md) (extension) |  |
