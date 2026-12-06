# inventory_component.AddItemDistribute

> Summary: Adds the item to this inventory, including sub-inventories. Fails if no items could be added.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Adds the item to this inventory, including sub-inventories. Fails if no items could be added.
AddItemDistribute<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItemDistribute to an Inv that has a nested inventory Sub` → `subAdded=ok distribute=ok added=1 placedIn=Inv invItems=2 subItems=0`
