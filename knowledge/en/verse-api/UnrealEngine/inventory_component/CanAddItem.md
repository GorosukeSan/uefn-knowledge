# inventory_component.CanAddItem

> Summary: Returns a failure reason (such as being full) if the provided item entity cannot be added. Does not consider sub-inventories.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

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
- Partially verified (v44.00, in the editor): `CanAddItem: empty / an item already in / an entity without item_component. Does CanAddItem fire no event?` → `empty=ok alreadyIn=ok noItemComponent=error eventsFromCanAdd: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

HasRoom(Bag:inventory_component, Item:entity)<transacts>:logic =
    # 実際には入れず、入れられるかだけを調べる
    R := Bag.CanAddItem(Item)
    if (R.GetError[]):
        false
    else:
        true
```
