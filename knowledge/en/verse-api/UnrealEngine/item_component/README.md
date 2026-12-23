# item_component

> Summary: Anything using this component should be considered an item. Required to interact with inventories.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Anything using this component should be considered an item. Required to interact with inventories.
item_component<native><public> := class<final_super>(component):
    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}

    # Returns the inventory_component this item currently resides in. Fails if it cannot find a valid parent inventory.
    GetParentInventory<native><final><public>()<decides><reads>:inventory_component

    # Succeeds if this item is considered currently within an inventory and equipped.
    IsEquipped<native><final><public>()<decides><reads>:void

    # Broadcast when this item changes inventory.
    ChangeInventoryEvent<native><final><public>:listenable(change_inventory_result) = external {}

    # Broadcast when this item is equipped or unequipped.
    ChangeEquippedEvent<native><final><public>:listenable(change_equipped_result) = external {}

    @available {MinUploadedAtFNVersion := 3800}
    # Attempts to equip this item within the inventory it is currently in.
    # Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
    Equip<final><native><public>()<transacts>:result(false, []equip_item_error)

    @available {MinUploadedAtFNVersion := 3800}
    # Attempts to unequip this item.
    # Fails if not in an inventory, not currently equipped or if unequip_item_query_event contains any errors after querying.
    Unequip<final><native><public>()<transacts>:result(false, []unequip_item_error)

    @editable
    # Add one or more category instances to help define and organize this item.
    Categories<native><public>:[]item_category = external {}

    # Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
    #  Fails if the item is already a pickup. The transform of the item will not be altered except to unparent it from any inventory.
    (/UnrealEngine.com/Itemization/item_component:)Drop<native><public>()<transacts><decides>:void

    # Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
    #  Fails if the item is already in the world. The transform of the dropped item will be set to WorldTransform.
    (/UnrealEngine.com/Itemization/item_component:)Drop<native><public>(WorldTransform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void

    # Fails if this item is already in an inventory, or the inventory cannot accept the item.
    PickUp<native><public>(Inventory:inventory_component)<transacts><decides>:void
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

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default Categories of item_component, and when 2 are put in` → `default=0 set=2 firstIsA=t`
