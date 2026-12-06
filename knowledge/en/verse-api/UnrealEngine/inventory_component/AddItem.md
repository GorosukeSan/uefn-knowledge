# inventory_component.AddItem

> Summary: Adds the item to this inventory only, ignoring sub-inventories. Fails if no items could be added.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Adds the item to this inventory only, ignoring sub-inventories. Fails if no items could be added.
AddItem<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItem one item to an empty inventory` → `ok=added=1 modified=0 items=1 parentIsInvEntity=true`
- Partially verified (v44.00, in the editor): `AddItem the same item twice` → `first=ok second=ok items=1`
- Partially verified (v44.00, in the editor): `AddItem an entity with no item_component` → `plain=error items=0`
