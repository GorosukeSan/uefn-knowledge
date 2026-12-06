# item_component.Equip

> Summary: Attempts to equip this item within the inventory it is currently in. Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Attempts to equip this item within the inventory it is currently in.
# Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
Equip<final><native><public>()<transacts>:result(false, []equip_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Equip an item that was put into the inventory` → `equip=ok isEquipped=true equippedItems=1`
- Partially verified (v44.00, in the editor): `Equip an item that is not in the inventory` → `equipOutsideInventory=error`
