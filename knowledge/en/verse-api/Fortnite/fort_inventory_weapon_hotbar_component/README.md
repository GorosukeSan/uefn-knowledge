# fort_inventory_weapon_hotbar_component
> Summary: The container for a player's weapons and gadgets (the weapon hotbar). `SetMaxSlots` changes how many they can hold.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Use it for rules such as "two weapons only" or "up to ten weapons". The island setting for maximum equipment slots goes from 0 to 5; `SetMaxSlots` can go beyond that.

Adding and counting weapons uses the functions inherited from [inventory_component](../../UnrealEngine/inventory_component/README.md).

## How to use it
It is not attached to the player entity itself. Search the descendants.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Limits the player who presses the button to two weapons
two_weapon_device := class(creative_device):
    @editable
    RuleButton:button_device = button_device{}

    WeaponLimit:int = 2

    OnBegin<override>()<suspends>:void =
        RuleButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Hotbar.SetMaxSlots(WeaponLimit)
```

Only this type has `SetMaxSlots`. Other kinds of inventories, such as resources and ammo, do not.

## Behavior and notes
### Extra slots may not be selectable on screen
The default is 5 slots. With 10 or 20 slots, that many items fit, and `AddItem` beyond that returned an error (v44.00).

With ten assault rifles, however, the hotbar on screen still showed 5 slots. From the sixth on, neither the number keys nor the mouse wheel could select them. Build your own screen that equips them with `item_component.Equip` ([more weapon hotbar slots](../../../uefn/04_Gameplay_Platform/InventorySlots.md)).

### Reducing slots drops items
Reducing a player with ten items to 6 slots dropped the 4 that did not fit on the ground (v44.00). If they should not drop, decide what to remove and put it away first. 0 and negative numbers give 0 slots.

### The last container to be chosen
According to the digest, this inventory has the lowest priority. Items without the `WorldItem` category go here only when every other valid inventory is full.

## Declaration
```verse
# `fort_inventory_weapon_hotbar_component` is the UEFN inventory for Fortnite weapons and gadgets. N.B. This inventory has the lowest priority and Items that do not have the WorldItem category will only be added to it if there is no space in any other valid inventory.
fort_inventory_weapon_hotbar_component<native><public> := class<final>(fort_inventory_component):
    # Sets the total number of slots.
    SetMaxSlots<native><public>(InNumSlots:int):void
```

## Functions
| Function | Description |
| --- | --- |
| `SetMaxSlots` | Changes the number of slots. |

## Related
- [More weapon hotbar slots](../../../uefn/04_Gameplay_Platform/InventorySlots.md)
- [item_component](../../UnrealEngine/item_component/README.md)
