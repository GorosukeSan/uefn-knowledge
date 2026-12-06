# item_granter_device.CycleToRandomItem

> Summary: Cycles to a random item. If *Grant on Cycle* is set `Agent` will be granted the item.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Cycles to a random item. If *Grant on Cycle* is set `Agent` will be granted the item.
CycleToRandomItem<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemIndex changes over CycleToRandomItem(P) x5` → `0->0->0->0->0->0`
