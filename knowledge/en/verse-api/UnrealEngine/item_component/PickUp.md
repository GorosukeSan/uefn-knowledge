# item_component.PickUp

> Summary: Fails if this item is already in an inventory, or the inventory cannot accept the item.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Fails if this item is already in an inventory, or the inventory cannot accept the item.
PickUp<native><public>(Inventory:inventory_component)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PickUp[Inv] an item placed in the scene` → `pickup=ok items=1`
