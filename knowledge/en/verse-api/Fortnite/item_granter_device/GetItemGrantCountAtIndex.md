# item_granter_device.GetItemGrantCountAtIndex

> Summary: Returns the number of items this Item Granter will award for the item at the specified `Index`. This will return 0 if `Index` is invalid. If *Cycle Behavior* is *Stop*, `Index` is clamped to the number of items in the Item Granter. If *Cycle Behavior* is *Wrap*, `Index` is modulo'd to the number of items in the Item Granter.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the number of items this Item Granter will award for the item at the specified `Index`.
# This will return 0 if `Index` is invalid.
# If *Cycle Behavior* is *Stop*, `Index` is clamped to the number of items in the Item Granter.
# If *Cycle Behavior* is *Wrap*, `Index` is modulo'd to the number of items in the Item Granter.
GetItemGrantCountAtIndex<public>(Index:int)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemGrantCountAtIndex(0〜3 / -1)` → `[0..3]=3,3,3,3 -1=3`
