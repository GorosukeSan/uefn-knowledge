# item_component.Unequip

> Summary: Attempts to unequip this item. Fails if not in an inventory, not currently equipped or if unequip_item_query_event contains any errors after querying.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Attempts to unequip this item.
# Fails if not in an inventory, not currently equipped or if unequip_item_query_event contains any errors after querying.
Unequip<final><native><public>()<transacts>:result(false, []unequip_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior summary
- Unequip when not equipped also succeeds (no error). This does not match the digest's "fails if not equipped" (verified (v44.00, in the editor): the second also succeeds).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Equip → Unequip ×2` → `unequip=ok again=ok isEquipped=false`
- Partially verified (v44.00, in the editor): `Events of Unequip when not equipped, and Unequip after equipping` → `notEquipped=ok equipped=ok isEquipped=f events: add=1 remove=0 equip=1 unequip=1 changeInv=1(none->Inv) changeEq=2(f)`
- Partially verified (v44.00, in the editor): `Unequip on an item outside an inventory (number of errors)` → `outsideInventory=error(1)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

TakeOff(Item:item_component)<transacts>:void =
    R := Item.Unequip()
    if (Errors := R.GetError[]):
        Print("unequip failed: {Errors.Length}")
    else:
        Print("unequipped")
```
