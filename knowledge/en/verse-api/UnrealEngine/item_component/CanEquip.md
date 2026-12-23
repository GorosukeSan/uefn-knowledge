# item_component.CanEquip

> Summary: item_component.CanEquip
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
(Item:item_component).CanEquip<native><public>()<transacts>:result(false, []equip_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- Extension function: call `X.CanEquip(...)` on a value of `item_component`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanEquip while outside the inventory / inside / equipped` → `outside=error inInventory=ok alreadyEquipped=ok isEquipped=true`
- Partially verified (v44.00, in the editor): `Compare with the real Equip: even if CanEquip succeeds for an already equipped item, what is the result of calling the real Equip again (and the equipped count)` → `not equipped: can=ok | Equip#1=ok then can=ok | Equip#2 (already equipped)=ok isEquipped=true equippedItems=1`
- Partially verified (v44.00, in the editor): `Other states: CanEquip after equip → unequip, after removing from the inventory (does it return to the outside state?), and after moving to another inventory` → `Equip->Unequip: can=ok | RemoveItem from Inv: can=error | in 2nd inventory: can=ok Equip=ok equippedIn1=0 equippedIn2=1`
- Partially verified (v44.00, in the editor): `CanEquip of an item taken out with RemoveItem (number of errors)` → `afterRemove canEquip=error(1)`

## Notes
- CanEquip succeeds even for an item that is already equipped.

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CanWear(Item:item_component)<transacts>:logic =
    R := Item.CanEquip()
    if (R.GetError[]):
        false
    else:
        true
```
