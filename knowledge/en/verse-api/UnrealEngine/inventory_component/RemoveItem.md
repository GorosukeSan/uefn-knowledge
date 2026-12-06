# inventory_component.RemoveItem

> Summary: Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
RemoveItem<native><final><public>(Item:entity)<transacts>:result(remove_item_result, []remove_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveItem x2 on an item that was added with AddItem` → `first=ok amount=1 second=error items=0 itemInScene=false`
