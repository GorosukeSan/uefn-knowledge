# fort_inventory_component

> Summary: `fort_inventory_component` is a shared class for all Fortnite inventories, with appropriate default UI and behavior. The HUD when using the BR Style Inventory Configuration will only be shown when using the default configuration. If new inventories are added you will need to create your own custom HUD using Verse UI.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# `fort_inventory_component` is a shared class for all Fortnite inventories, with appropriate default UI and behavior. The HUD when using the BR Style Inventory Configuration will only be shown when using the default configuration. If new inventories are added you will need to create your own custom HUD using Verse UI.
fort_inventory_component<native><public> := class<epic_internal>(inventory_component):
    # Returns the total number of slots in this inventory.
    GetMaxSlots<native><public>()<decides><reads>:int
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetMaxSlots](GetMaxSlots.md) | Returns the total number of slots in this inventory. |

## Behavior summary
- There are 9 among the player's descendants (weapon, building, harvesting, trap, material, ammo, currency, and 2 untyped fort ones). Above them is an ordinary untyped inventory_component.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Kind, GetMaxSlots, item count, equipped count and attached entity of the fort_inventory_component among the player's descendants` → ` other(slots=30,items=1,equipped=0,onPlayer=f) build(slots=4,items=4,equipped=0,onPlayer=f) harvest(slots=1,items=1,equipped=1,onPlayer=f) weapon(slots=5,items=0,equipped=0,onPlayer=f) currencies(slots=fail,items=0,equipped=0,onPlayer=f) resources(slots=fail,items=0,equipped=0,onPlayer=f) ammo(slots=fail,items=0,equipped=0,onPlayer=f) other(slots=fail,items=0,equipped=0,onPlayer=f) trap(slots=fail,items=0,equipped=0,onPlayer=f)`
- Partially verified (v44.00, in the editor): `Number of nested inventories and items for each kind of inventory_component among the player's descendants` → ` plain:subInv=9,items=0 fort(other):subInv=0,items=1 build:subInv=0,items=4 harvest:subInv=0,items=1 weapon:subInv=0,items=0 currencies:subInv=0,items=0 resources:subInv=0,items=0 ammo:subInv=0,items=0 fort(other):subInv=0,items=0 trap:subInv=0,items=0`
- Partially verified (v44.00, in the editor): `AddItemDistribute an assault rifle into the 30 slot fort inventory (untyped) → where did it go?` → `rootDistribute=error landedIn=none`
- Partially verified (v44.00, in the editor): `AddItemDistribute a held_item_template likewise → where did it go?` → `heldDistribute=error landedIn=none`
- Partially verified (v44.00, in the editor): `AddItem an assault rifle to the building hotbar (4 slots, 4 items)` → `weaponIntoBuildHotbar=error where=none buildItems=4`

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
