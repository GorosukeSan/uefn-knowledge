# fort_inventory_component

> Summary: The common type of the inventories every player starts with: weapons, building pieces, materials and so on. It adds `GetMaxSlots` to [inventory_component](../../UnrealEngine/inventory_component/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Use it to count free slots before giving a weapon, or to build your own inventory screen. Adding, removing and listing items use the functions of the base class.

You cannot create this type yourself. For your own chests and bags, use `inventory_component`.

## How to use it
You can search by this type, but normally you search by the type of each kind. This example counts the free slots in the weapon hotbar.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Prints how many weapon hotbar slots are free for whoever presses the button
free_slot_device := class(creative_device):
    @editable
    CheckButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        CheckButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for:
            Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)
            MaxSlots := Hotbar.GetMaxSlots[]
        do:
            Print("Free slots: {MaxSlots - Hotbar.GetItems().Length}")
```

The inventories are on descendants of the player, not on the player's own entity. They may not exist right after joining, so at the start of a game wait a little and search a few times.

## Number of slots
`GetMaxSlots[]` fails for an inventory with no limit. For a player on v44.00 it gave:

| Inventory | Slots |
| --- | --- |
| Weapon hotbar | 5 |
| Building | 4 |
| Harvesting tool | 1 |
| One with no specific kind | 30 |
| Currency, materials, ammo, traps | Fails (no limit) |

Do not read the failure as "0 slots". Only the weapon hotbar can be enlarged, with [SetMaxSlots](../fort_inventory_weapon_hotbar_component/README.md). On v44.00, `AddItem` on the full harvesting tool inventory returned an error, and so did adding a weapon to the building inventory.

## Declaration
```verse
# `fort_inventory_component` is a shared class for all Fortnite inventories, with appropriate default UI and behavior. The HUD when using the BR Style Inventory Configuration will only be shown when using the default configuration. If new inventories are added you will need to create your own custom HUD using Verse UI.
fort_inventory_component<native><public> := class<epic_internal>(inventory_component):
    # Returns the total number of slots in this inventory.
    GetMaxSlots<native><public>()<decides><reads>:int
```

## Functions
| Function | Description |
| --- | --- |
| `GetMaxSlots` | Returns the number of slots. Fails for an inventory with no limit. |

## Related
- [fort_inventory_weapon_hotbar_component](../fort_inventory_weapon_hotbar_component/README.md)
- [Weapon hotbar slots](../../../uefn/04_Gameplay_Platform/InventorySlots.md)
