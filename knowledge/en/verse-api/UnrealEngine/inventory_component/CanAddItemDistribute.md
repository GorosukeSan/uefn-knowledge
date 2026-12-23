# inventory_component.CanAddItemDistribute

> Summary: Returns a failure reason (such as being full) if the provided item entity cannot be added. AddItemDistribute allows the item to enter sub-inventories.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Returns a failure reason (such as being full) if the provided item entity cannot be added. AddItemDistribute allows the item to enter sub-inventories.
(Inventory:inventory_component).CanAddItemDistribute<native><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(false, []add_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- Extension function: call `X.CanAddItemDistribute(...)` on a value of `inventory_component`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanAddItemDistribute on an Inv that has a nested inventory` → `can=ok invItemsAfter=1 subItemsAfter=0 parentInv=none`
- Partially verified (v44.00, in the editor): `CanAddItemDistribute on an inventory without nesting (item / no item_component)` → `item=ok plain=error itemsAfter=0`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

HasRoom(Bag:inventory_component, Item:entity)<transacts>:logic =
    R := Bag.CanAddItemDistribute(Item)
    if (R.GetError[]):
        false
    else:
        true
```
