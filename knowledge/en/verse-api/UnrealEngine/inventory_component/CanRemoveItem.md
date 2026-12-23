# inventory_component.CanRemoveItem

> Summary: Returns a failure reason if the provided item is not present or cannot be removed.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Returns a failure reason if the provided item is not present or cannot be removed.
(Inventory:inventory_component).CanRemoveItem<native><public>(Item:entity)<transacts>:result(false, []remove_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- Extension function: call `X.CanRemoveItem(...)` on a value of `inventory_component`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanRemoveItem before / after adding` → `notInInventory=error inInventory=ok itemsAfter=1`
- Partially verified (v44.00, in the editor): `CanRemoveItem on an equipped item (does not remove; is there no event?)` → `equippedCanRemove=ok stillIn=1 events: add=1 remove=0 equip=1 unequip=0 changeInv=1(none->Inv) changeEq=1(t)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CanDrop(Bag:inventory_component, Item:entity)<transacts>:logic =
    R := Bag.CanRemoveItem(Item)
    if (R.GetError[]):
        false
    else:
        true
```
