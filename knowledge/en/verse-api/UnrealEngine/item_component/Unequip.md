# item_component.Unequip

> Summary: Attempts to unequip this item. Fails if not in an inventory, not currently equipped or if unequip_item_query_event contains any errors after querying.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Attempts to unequip this item.
# Fails if not in an inventory, not currently equipped or if unequip_item_query_event contains any errors after querying.
Unequip<final><native><public>()<transacts>:result(false, []unequip_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Equip → Unequip ×2` → `unequip=ok again=ok isEquipped=false`
