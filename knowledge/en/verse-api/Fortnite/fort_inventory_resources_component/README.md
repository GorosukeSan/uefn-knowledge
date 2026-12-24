# fort_inventory_resources_component

> Summary: The inventory for building materials: wood, stone and metal.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Use it in a crafting station of your own to check and spend what the player has. Read the amount from the `stackable_component` of the item inside. There is no slot limit.

It does not accept anything else: trying to add an assault rifle returned an error (v44.00).

## Declaration
```verse
# `fort_inventory_resources_component` is the inventory for Fortnite resources.
fort_inventory_resources_component<native><public> := class<final>(fort_inventory_component):
```

## Related
- [fort_inventory_component (shared notes)](../fort_inventory_component/README.md)
- [stackable_component](../../Verse/stackable_component/README.md)
