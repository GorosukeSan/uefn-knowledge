# item_component.Equip

> Summary: Attempts to equip this item within the inventory it is currently in. Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Attempts to equip this item within the inventory it is currently in.
# Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
Equip<final><native><public>()<transacts>:result(false, []equip_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior summary
- Equipping twice in a row succeeds both times, and EquipItemEvent fires only once (verified (v44.00, in the editor): the second also succeeds).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Equip an item that was put into the inventory` → `equip=ok isEquipped=true equippedItems=1`
- Partially verified (v44.00, in the editor): `Equip an item that is not in the inventory` → `equipOutsideInventory=error`
- Partially verified (v44.00, in the editor): `Equip twice (result of the second and number of events)` → `first=ok second=ok events: add=1 remove=0 equip=1 unequip=0 changeInv=1(none->Inv) changeEq=1(t)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Wear(Item:item_component)<transacts>:void =
    R := Item.Equip()
    if (Errors := R.GetError[]):
        Print("equip failed: {Errors.Length}")
    else:
        Print("equipped")
```
