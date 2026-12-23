# fort_inventory_build_hotbar_component

> Summary: `fort_inventory_build_hotbar_component` is the UEFN inventory for Fortnite build tools.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# `fort_inventory_build_hotbar_component` is the UEFN inventory for Fortnite build tools.
fort_inventory_build_hotbar_component<native><public> := class<final>(fort_inventory_component):
```

## Behavior summary
- `class<final>(fort_inventory_component)`. To find the one in the player's belongings, search with `FindDescendantComponents` among the descendants of the player.
- GetMaxSlots is 4, and it holds 4 building tools (verified (v44.00, in the editor): the same in 2 sessions).
- Directly under the player's root inventory (an untyped inventory_component) there are 9 fort inventories (GetInventories returns 9).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The 4 equipped states of the building hotbar and CanRemoveItem of the first (without removing)` → `buildItemsEquipped=---- canRemoveFirst=ok`
