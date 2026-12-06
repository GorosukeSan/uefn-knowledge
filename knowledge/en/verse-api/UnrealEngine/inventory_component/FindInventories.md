# inventory_component.FindInventories

> Summary: Returns a list of all sub-inventories within this inventory and its descendant inventories.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 2930}
# Returns a list of all sub-inventories within this inventory and its descendant inventories.
FindInventories<native><final><public>()<reads>:generator(inventory_component)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 2930}` (usable in projects uploaded with v29.30 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Number of FindInventories and GetInventories on an Inv that has one nested inventory` → `find=1 get=1 subAdded=ok`
