# fort_inventory_weapon_hotbar_component

> Summary: `fort_inventory_weapon_hotbar_component` is the UEFN inventory for Fortnite weapons and gadgets. N.B. This inventory has the lowest priority and Items that do not have the WorldItem category will only be added to it if there is no space in any other valid inventory.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# `fort_inventory_weapon_hotbar_component` is the UEFN inventory for Fortnite weapons and gadgets. N.B. This inventory has the lowest priority and Items that do not have the WorldItem category will only be added to it if there is no space in any other valid inventory.
fort_inventory_weapon_hotbar_component<native><public> := class<final>(fort_inventory_component):
    # Sets the total number of slots.
    SetMaxSlots<native><public>(InNumSlots:int):void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetMaxSlots](SetMaxSlots.md) | Sets the total number of slots. |

## Behavior summary
- `class<final>(fort_inventory_component)`. To find the one in the player's belongings, search with `FindDescendantComponents` among the descendants of the player.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Equip the assault rifle put in the weapon hotbar and GetEquippedItems` → `weaponEquip=ok equippedCount=1`
