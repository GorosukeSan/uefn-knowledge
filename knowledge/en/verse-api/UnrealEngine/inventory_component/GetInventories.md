# inventory_component.GetInventories

> Summary: Returns a list of sub-inventories of this inventory only.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Returns a list of sub-inventories of this inventory only.
GetInventories<native><final><public>()<reads>:[]inventory_component
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItem an entity that is both an inventory and an item → GetInventories` → `addSub=ok inventories=1`
