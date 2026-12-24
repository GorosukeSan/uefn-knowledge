# fort_inventory_trap_component

> Summary: The inventory for traps to be placed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Find it to check how many traps you gave out or to take back the rest. There is no slot limit. It is separate from the weapon hotbar, so traps fit even when the weapon slots are full.

A custom `held_item_template` did not go in (v44.00).

## Declaration
```verse
# `fort_inventory_trap_component` is the UEFN inventory for the Fortnite trap slot.
fort_inventory_trap_component<native><public> := class<final>(fort_inventory_component):
```

## Related
- [fort_inventory_component (shared notes)](../fort_inventory_component/README.md)
