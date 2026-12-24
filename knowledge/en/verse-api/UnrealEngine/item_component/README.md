# item_component

> Summary: Turns an entity into an item. Only entities with this component can go into an inventory, be equipped, or be dropped.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it to build custom items, and to make a player equip or drop a weapon they are carrying from Verse.

The container is [inventory_component](../inventory_component/README.md). Operations on a single item (equip, drop, where is it now) are here; listing contents and moving them in and out are on the container.

For your first item, the easy start is [held_item_template](../../Fortnite/held_item_template/README.md), which already has this component and everything else an item needs. Then add components of your own, like the one below.

## How to use it
Adding your own component to an item lets it react to being equipped. This lantern glows only while it is held.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# A lantern lit only while held (attach to an entity with an item_component and a light)
lantern_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Item := Entity.GetComponent[item_component]):
            set Subscriptions = array{Item.ChangeEquippedEvent.Subscribe(OnEquippedChanged)}
            SetLit(logic{Item.IsEquipped[]})

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEquippedChanged(Change:change_equipped_result):void =
        SetLit(Change.IsItemEquipped)

    SetLit(IsLit:logic):void =
        if (Light := Entity.GetComponent[sphere_light_component]):
            if (IsLit?):
                Light.Enable()
            else:
                Light.Disable()
```

`ChangeEquippedEvent` arrives only on a change, so the state at the start is read with `IsEquipped[]` and passed to the same `SetLit`.

To make the item something players can pick up, add a mesh and a [fort_item_pickup_interactable_component](../../Fortnite/fort_item_pickup_interactable_component/README.md) to the same entity.

## Behavior and notes
### Being a child is not being in the inventory
Adding an item with `AddEntities` under an entity that has an inventory does not put it in. `GetParentInventory[]` and `Equip` both fail. Use `PickUp`, or `AddItem` on the container.

The same goes for taking it out. After `RemoveFromParent` alone, the item has left its parent but is still counted by `GetItems`. Use `RemoveItem` or `Drop`.

### Moving an item unequips it
Moving to another inventory, or `RemoveItem`, also unequips the item. Call `Equip` again if it should be held in the new place.

### Success does not always mean a change
On v44.00 these three calls succeeded, although the comments in the declaration say they fail:

- `Unequip` on an item that is in an inventory but not equipped (outside an inventory it returns an error)
- A second `Drop` on an item already in the world
- `PickUp` into the same inventory the item is already in

If your code depends on whether something changed, check `IsEquipped[]` or `GetParentInventory[]` first, or wait for the event.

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
| Field | Description |
| --- | --- |
| `ChangeInventoryEvent` | Signaled when the item changes inventory. |
| `ChangeEquippedEvent` | Signaled when the item is equipped or unequipped. Read `IsItemEquipped` to tell which. |
| `Categories` | Categories of the item ([FortniteItemCategories](../../Fortnite/FortniteItemCategories/README.md)). Empty by default. |

## Functions
| Function | Description |
| --- | --- |
| `OnBeginSimulation` | Called by the engine when simulation begins. Do not call it yourself. |
| `OnEndSimulation` | Called by the engine when simulation ends. Do not call it yourself. |
| `GetParentInventory` | Returns the inventory holding the item. Fails if there is none. |
| `IsEquipped` | Succeeds if the item is in an inventory and equipped. |
| [Equip](Equip.md) | Equips the item. Returns an error outside an inventory. |
| `Unequip` | Unequips the item. Returns an error outside an inventory. |
| [Drop](Drop.md) | Takes the item out and puts it in the world, at the given transform if any. |
| `PickUp` | Puts the item into the given inventory. |
| `CanEquip` (extension) | Checks whether it can be equipped, without equipping it. |
| `CanUnequip` (extension) | Checks whether it can be unequipped, without unequipping it. |

## Related
- [inventory_component](../inventory_component/README.md)
- [Building custom items](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)
- [Keeping and dropping items](../../../uefn/04_Gameplay_Platform/CustomItemRetentionAndDrop.md)
