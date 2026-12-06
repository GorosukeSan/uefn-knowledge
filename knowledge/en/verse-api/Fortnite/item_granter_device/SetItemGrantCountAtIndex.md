# item_granter_device.SetItemGrantCountAtIndex

> Summary: Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`. `Count` must be greater than 0. If *Cycle Behavior* is *Stop*, `ItemIndex` is clamped to the number of items in the Item Granter. If *Cycle Behavior* is *Wrap*, `ItemIndex` is modulo'd to the number of items in the Item Granter.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`.
# `Count` must be greater than 0.
# If *Cycle Behavior* is *Stop*, `ItemIndex` is clamped to the number of items in the Item Granter.
# If *Cycle Behavior* is *Wrap*, `ItemIndex` is modulo'd to the number of items in the Item Granter.
SetItemGrantCountAtIndex<public>(ItemIndex:int, Count:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetItemGrantCountAtIndex(0, 3) → Get, also for the out-of-range index 50` → `index0 0->3 index50 set3 -> 3`

## Notes
- `Count` must be greater than 0.
