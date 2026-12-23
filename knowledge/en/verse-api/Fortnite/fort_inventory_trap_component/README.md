# fort_inventory_trap_component

> Summary: `fort_inventory_trap_component` is the UEFN inventory for the Fortnite trap slot.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# `fort_inventory_trap_component` is the UEFN inventory for the Fortnite trap slot.
fort_inventory_trap_component<native><public> := class<final>(fort_inventory_component):
```

## Behavior summary
- `class<final>(fort_inventory_component)`. To find the one in the player's belongings, search with `FindDescendantComponents` among the descendants of the player.
- Directly under the player's root inventory (an untyped inventory_component) there are 9 fort inventories (GetInventories returns 9).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItem a held_item_template to the trap slot` → `heldIntoTrap=error where=none slots=fail`
