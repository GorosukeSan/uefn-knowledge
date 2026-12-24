# fort_inventory_currencies_component

> Summary: The inventory for currencies such as gold.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Read `StackSize` of its items to show a player's money or to check that they can afford something. It has no slot limit.

Things that are not currency do not go in: `AddItem` with a custom `held_item_template` returned an error (v44.00).

## Declaration
```verse
# `fort_inventory_currencies_component` is the inventory for Fortnite currencies.
fort_inventory_currencies_component<native><public> := class<final>(fort_inventory_component):
```

## Related
- [fort_inventory_component (shared notes)](../fort_inventory_component/README.md)
