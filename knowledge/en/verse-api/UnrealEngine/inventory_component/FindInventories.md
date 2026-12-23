# inventory_component.FindInventories

> Summary: Returns a list of all sub-inventories within this inventory and its descendant inventories.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Itemization`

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

## Behavior summary
- With 2 levels (Inv > A > B), FindInventories is 2 and GetInventories is 1 (verified (v44.00, in the editor): with 3 levels it increases by the depth).
- `<reads>`.
- Under the player's root inventory there are 9 fort inventories (9 with GetInventories).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Number of FindInventories and GetInventories on an Inv that has one nested inventory` → `find=1 get=1 subAdded=ok`
- Partially verified (v44.00, in the editor): `Nest 2 levels as Inv > A > B and FindInventories / GetInventories` → `depth2: find=2 get=1`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CountAll(Bag:inventory_component)<transacts>:int =
    # 子孫のインベントリすべてを数える
    var Count:int = 0
    for (Inv : Bag.FindInventories()):
        set Count += 1
    Count
```
