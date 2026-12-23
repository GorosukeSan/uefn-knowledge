# inventory_component.RemoveItem

> Summary: Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Itemization`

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

## Behavior summary
- For an item that is not in it, 1 error and no event (verified (v44.00, in the editor): 2 ways).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveItem x2 on an item that was added with AddItem` → `first=ok amount=1 second=error items=0 itemInScene=false`
- Partially verified (v44.00, in the editor): `Return value of RemoveItem (RemovedAmount, RemovedItems, Inventory, ModifiedItem) and events` → `ret=amount=1 items=1 invIsSelf=t modified=none events: add=1 remove=1 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- Partially verified (v44.00, in the editor): `RemoveItem an item that was not put in (number of errors and events)` → `notIn=error(1) events: add=0 remove=0 equip=0 unequip=0 changeInv=0(?->?) changeEq=0(?)`
- Partially verified (v44.00, in the editor): `RemoveItem an equipped item (does UnequipItemEvent fire?)` → `removeEquipped=ok isEquippedAfter=f equippedItems=0 events: add=1 remove=1 equip=1 unequip=1 changeInv=1(none->Inv) changeEq=2(f)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Discard(Bag:inventory_component, Item:entity)<transacts>:void =
    R := Bag.RemoveItem(Item)
    if (Removed := R.GetSuccess[]):
        Print("removed: {Removed.RemovedItems.Length}")
    else:
        Print("could not remove")
```
