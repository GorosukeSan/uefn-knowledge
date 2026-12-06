# fort_inventory_component.GetMaxSlots

> Summary: Returns the total number of slots in this inventory.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# Returns the total number of slots in this inventory.
GetMaxSlots<native><public>()<decides><reads>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `GetMaxSlots of the player's fort_inventory_component` → `fail(no limit?)`
