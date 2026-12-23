# fort_inventory_currencies_component

> Summary: `fort_inventory_currencies_component` is the inventory for Fortnite currencies.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# `fort_inventory_currencies_component` is the inventory for Fortnite currencies.
fort_inventory_currencies_component<native><public> := class<final>(fort_inventory_component):
```

## Behavior summary
- `class<final>(fort_inventory_component)`. To find the one in the player's belongings, search with `FindDescendantComponents` among the descendants of the player.
- Directly under the player's root inventory (an untyped inventory_component) there are 9 fort inventories (GetInventories returns 9).

## Behavior in the editor
- v44.00: `AddItem a held_item_template to the currency slot` → `heldIntoCurrencies=error items=0`
