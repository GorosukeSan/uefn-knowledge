# inventory_component

> Summary: A container component for items. A player's weapons and materials, and the contents of your own chests and bags, all go in and out through it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it to give weapons from Verse, look through what someone carries, or take back particular items. If you only hand out fixed items, placing an [item_granter_device](../../Fortnite/item_granter_device/README.md) is easier.

Only entities with an [item_component](../item_component/README.md) can go in. `AddItem` returns an error for any other entity.

## How to use it
This example puts a pistol in the weapon hotbar of whoever presses the button and equips it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Gives a pistol to whoever presses the button and equips it, unless there is no room
pistol_stand_device := class(creative_device):
    @editable
    TakeButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        TakeButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Give(Hotbar, pistol_template{})

    Give(Hotbar:inventory_component, ItemEntity:entity):void =
        Added := Hotbar.AddItem(ItemEntity, ?AllowMergeItems := false)
        if:
            Added.GetSuccess[]
            Item := ItemEntity.GetComponent[item_component]
        then:
            Item.Equip()
        else:
            Print("Could not give the pistol")
```

A player's belongings are not one container. Weapons, building pieces, materials and so on are separate inventories among the player's descendants. To give a weapon, find the [fort_inventory_weapon_hotbar_component](../../Fortnite/fort_inventory_weapon_hotbar_component/README.md) and call `AddItem` on it.

`AddItem` and `RemoveItem` return a `result`. They return an error when, for example, there is no room, so store the result and check it with `GetSuccess[]`.

## Putting items in
### AddItem and AddItemDistribute
`AddItem` uses only the inventory you call it on. `AddItemDistribute` also considers the inventories inside it.

On v44.00, `AddItemDistribute` put the item in the inventory it was called on, even with another inventory inside, unless something chose otherwise. To direct it to an inner one, handle [find_inventory_event](../find_inventory_event/README.md) in a component there and choose itself. Giving a weapon to a player's topmost inventory, on the other hand, put it in the weapon hotbar (v44.00). When you know the destination, finding that inventory and calling `AddItem` is more dependable.

### Moving from another inventory
`AddItem` on an item that is in another inventory moves it. The old one signals `RemoveItemEvent` and the new one `AddItemEvent`, so there is no need to remove it first. Adding an item again to the inventory it is already in also succeeds, but the count does not grow and no event fires (v44.00).

### Merging
`?AllowMergeItems` decides whether a stackable item may join an existing stack. Pass `false` if you want to take back exactly what you gave; once merged, you can no longer tell which part it was.

## Looking inside
| Goal | Direct contents only | Nested ones too |
| --- | --- | --- |
| List items | `GetItems` | `FindItems` |
| List inventories | `GetInventories` | `FindInventories` |

An inventory that is also an item, such as a bag, counts as one item itself. With one item in the bag, `FindItems` from outside gives two. To pick a kind of item, check each entity for a component you use as a mark.

## Taking items out
Use [RemoveItem](RemoveItem.md). Detaching the entity with `RemoveFromParent` alone leaves it in `GetItems`.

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
| Field | Description |
| --- | --- |
| `AddItemEvent` | Signaled when an item is added. Also reaches the outer inventories. |
| `RemoveItemEvent` | Signaled when an item is removed. Also reaches the outer inventories. |
| `EquipItemEvent` | Signaled when an item inside is equipped. Also reaches the outer inventories. |
| `UnequipItemEvent` | Signaled when an item inside is unequipped. Also reaches the outer inventories. |

## Functions
| Function | Description |
| --- | --- |
| `OnReceive` | Called by the engine when a scene event arrives. Do not call it yourself. |
| `AddItem` | Adds an item to this inventory only. |
| `AddItemDistribute` | Adds an item, also considering the inventories inside. |
| [RemoveItem](RemoveItem.md) | Removes an item from this inventory or those inside it. |
| `GetItems` | Returns the items directly inside. |
| `FindItems` | Returns items, including those in nested inventories. |
| `GetInventories` | Returns the inventories directly inside. |
| `FindInventories` | Returns inventories, including nested ones. |
| `GetEquippedItems` | Returns the equipped items. There can be more than one. |
| `CanAddItem` (extension) | Checks whether `AddItem` would work, without adding. |
| `CanAddItemDistribute` (extension) | Checks whether `AddItemDistribute` would work, without adding. |
| `CanRemoveItem` (extension) | Checks whether `RemoveItem` would work, without removing. |

## Related
- [item_component](../item_component/README.md)
- [Giving and taking back items](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
- [Built-in entities](../../../uefn/02_SceneGraphDesign/StandardEntities.md)
