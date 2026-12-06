# item_granter_device.SetNextItem

> Summary: Sets the next item to be granted. * `Index` should be between `0` and the available item count - 1. * Calling `SetNextItem` with an invalid index will do nothing.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the next item to be granted.
# * `Index` should be between `0` and the available item count - 1.
# * Calling `SetNextItem` with an invalid index will do nothing.
SetNextItem<public>(Index:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetNextItem(1) / SetNextItem(99) → GetItemIndex, then restore` → `before=0 set1=0 set99=0`

## Notes
- `Index` ranges from 0 to the number of items minus 1.
