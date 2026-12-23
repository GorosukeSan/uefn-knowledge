# fort_inventory_harvest_tool_component

> Summary: `fort_inventory_harvest_tool_component` is the UEFN inventory for the Fortnite harvest tool.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# `fort_inventory_harvest_tool_component` is the UEFN inventory for the Fortnite harvest tool.
fort_inventory_harvest_tool_component<native><public> := class<final>(fort_inventory_component):
```

## Behavior summary
- `class<final>(fort_inventory_component)`. To find the one in the player's belongings, search with `FindDescendantComponents` among the descendants of the player.
- Directly under the player's root inventory (an untyped inventory_component) there are 9 fort inventories (GetInventories returns 9).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Equip / IsEquipped of the item (pickaxe) in the harvesting tool slot` → `pickaxeEquip=ok isEquipped=t hasPickup=f inScene=t`
