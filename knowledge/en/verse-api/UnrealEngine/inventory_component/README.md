# inventory_component

> Summary: Inventory components hold items. An entity with an inventory component can be considered to have an inventory. The inventory component controls which items can enter or exit. They also determine whether an item can be equipped.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Inventory components hold items. An entity with an inventory component can be considered to have an inventory.
# The inventory component controls which items can enter or exit.
# They also determine whether an item can be equipped.
inventory_component<native><public> := class<final_super>(component):
    @available {MinUploadedAtFNVersion := 4000}
    OnReceive<override><native>(SceneEvent:scene_event):logic

    @available {MinUploadedAtFNVersion := 3800}
    # Adds the item to this inventory only, ignoring sub-inventories. Fails if no items could be added.
    AddItem<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)

    @available {MinUploadedAtFNVersion := 3800}
    # Adds the item to this inventory, including sub-inventories. Fails if no items could be added.
    AddItemDistribute<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)

    @available {MinUploadedAtFNVersion := 3800}
    # Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
    RemoveItem<native><final><public>(Item:entity)<transacts>:result(remove_item_result, []remove_item_error)

    # Returns a list of items within this inventory only.
    GetItems<native><final><public>()<reads>:[]entity

    # Returns a list of items (of a specific type) within this inventory only.
    GetItems<native><final><public>(Type:castable_subtype(item_component))<reads>:[]entity

    @available {MinUploadedAtFNVersion := 2930}
    # Returns a list of all items within this inventory and its descendant inventories.
    FindItems<native><final><public>()<reads>:generator(entity)

    # Returns a list of all items (of a specific type) within this inventory and its descendant inventories.
    FindItems<native><final><public>(Type:castable_subtype(item_component))<reads>:[]entity

    # Returns a list of sub-inventories of this inventory only.
    GetInventories<native><final><public>()<reads>:[]inventory_component

    @available {MinUploadedAtFNVersion := 2930}
    # Returns a list of all sub-inventories within this inventory and its descendant inventories.
    FindInventories<native><final><public>()<reads>:generator(inventory_component)

    GetEquippedItems<final><native><public>():[]entity

    # Triggered when an item is added. Fires on this inventory, then propagates up to all ancestor inventories.
    AddItemEvent<native><final><public>:listenable(add_item_result) = external {}

    # Triggered when an item is removed. Fires on this inventory, then propagates up to all ancestor inventories.
    RemoveItemEvent<native><final><public>:listenable(remove_item_result) = external {}

    # Triggered when an item is equipped. Fires on this inventory, then propagates up to all ancestor inventories.
    EquipItemEvent<native><final><public>:listenable(equip_item_result) = external {}

    # Triggered when an item is unequipped. Fires on this inventory, then propagates up to all ancestor inventories.
    UnequipItemEvent<native><final><public>:listenable(unequip_item_result) = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AddItemEvent` | `AddItemEvent<native><final><public>:listenable(add_item_result) = external {}` | Triggered when an item is added. Fires on this inventory, then propagates up to all ancestor inventories. |
| `RemoveItemEvent` | `RemoveItemEvent<native><final><public>:listenable(remove_item_result) = external {}` | Triggered when an item is removed. Fires on this inventory, then propagates up to all ancestor inventories. |
| `EquipItemEvent` | `EquipItemEvent<native><final><public>:listenable(equip_item_result) = external {}` | Triggered when an item is equipped. Fires on this inventory, then propagates up to all ancestor inventories. |
| `UnequipItemEvent` | `UnequipItemEvent<native><final><public>:listenable(unequip_item_result) = external {}` | Triggered when an item is unequipped. Fires on this inventory, then propagates up to all ancestor inventories. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnReceive](OnReceive.md) |  |
| [AddItem](AddItem.md) | Adds the item to this inventory only, ignoring sub-inventories. Fails if no items could be added. |
| [AddItemDistribute](AddItemDistribute.md) | Adds the item to this inventory, including sub-inventories. Fails if no items could be added. |
| [RemoveItem](RemoveItem.md) | Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed. |
| [GetItems](GetItems.md) | Returns a list of items within this inventory only. |
| [FindItems](FindItems.md) | Returns a list of all items within this inventory and its descendant inventories. |
| [GetInventories](GetInventories.md) | Returns a list of sub-inventories of this inventory only. |
| [FindInventories](FindInventories.md) | Returns a list of all sub-inventories within this inventory and its descendant inventories. |
| [GetEquippedItems](GetEquippedItems.md) |  |
| [CanAddItem](CanAddItem.md) (extension) | Returns a failure reason (such as being full) if the provided item entity cannot be added. Does not consider sub-invento |
| [CanAddItemDistribute](CanAddItemDistribute.md) (extension) | Returns a failure reason (such as being full) if the provided item entity cannot be added. AddItemDistribute allows the |
| [CanRemoveItem](CanRemoveItem.md) (extension) | Returns a failure reason if the provided item is not present or cannot be removed. |

## Behavior summary
- The player's belongings are the inventory_component among the player's descendants (1 untyped root and the 9 fort inventories under it).
