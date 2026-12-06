# fort_inventory_weapon_hotbar_component

> Summary: `fort_inventory_weapon_hotbar_component` is the UEFN inventory for Fortnite weapons and gadgets. N.B. This inventory has the lowest priority and Items that do not have the WorldItem category will only be added to it if there is no space in any other valid inventory.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Itemization`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# `fort_inventory_weapon_hotbar_component` is the UEFN inventory for Fortnite weapons and gadgets. N.B. This inventory has the lowest priority and Items that do not have the WorldItem category will only be added to it if there is no space in any other valid inventory.
fort_inventory_weapon_hotbar_component<native><public> := class<final>(fort_inventory_component):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetMaxSlots](SetMaxSlots.md) | Sets the total number of slots. |
