# inventory_component.AddItem

> Summary: Adds the item to this inventory only, ignoring sub-inventories. Fails if no items could be added.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Itemization`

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

## Behavior summary
- AddItem of the same item again also succeeds, and events do not increase (verified (v44.00, in the editor): items=1 and the event count stays 1).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItem one item to an empty inventory` → `ok=added=1 modified=0 items=1 parentIsInvEntity=true`
- Partially verified (v44.00, in the editor): `AddItem the same item twice` → `first=ok second=ok items=1`
- Partially verified (v44.00, in the editor): `AddItem an entity with no item_component` → `plain=error items=0`
- Partially verified (v44.00, in the editor): `AddedItems of the return value of AddItem, and AddItemEvent / ChangeInventoryEvent` → `ret=added=1 modified=0 addedIsItem=t events: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- Partially verified (v44.00, in the editor): `AddItem the same item twice (number of errors and events of the second)` → `first=ok second=ok events: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- Partially verified (v44.00, in the editor): `Put in 2 items with AllowMergeItems := false / true (ordinary items that cannot stack)` → `noMerge=ok merge=ok added=1 modified=0 items=2`
- Partially verified (v44.00, in the editor): `AddItem an item that is in inventory A into another inventory B` → `addToInv=ok moveToOther=ok parent=other invItems=0 events: add=1 remove=1 equip=0 unequip=0 changeInv=2(none->other) changeEq=0(?)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Pick(Bag:inventory_component, Item:entity)<transacts>:void =
    R := Bag.AddItem(Item)
    if (Added := R.GetSuccess[]):
        Print("added: {Added.AddedItems.Length}")
    else:
        Print("could not add")
```
