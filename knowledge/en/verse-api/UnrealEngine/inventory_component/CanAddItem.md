# inventory_component.CanAddItem

> Summary: Returns a failure reason (such as being full) if the provided item entity cannot be added. Does not consider sub-inventories.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Returns a failure reason (such as being full) if the provided item entity cannot be added. Does not consider sub-inventories.
(Inventory:inventory_component).CanAddItem<native><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(false, []add_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- Extension function: call `X.CanAddItem(...)` on a value of `inventory_component`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanAddItem on an empty inventory` → `can=ok itemsAfter=0`
