# item_component.CanUnequip

> Summary: item_component.CanUnequip
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
(Item:item_component).CanUnequip<native><public>()<transacts>:result(false, []unequip_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- Extension function: call `X.CanUnequip(...)` on a value of `item_component`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanUnequip before equipping / while equipped` → `notEquipped=ok equipped=ok stillEquipped=true`
- Partially verified (v44.00, in the editor): `Compare with the real Unequip: line up CanUnequip while not equipped and the result of the real Unequip before equipping, while equipped, and after unequipping` → `not equipped: can=ok real Unequip=ok | equipped: can=ok real Unequip=ok | after unequip: can=ok real Unequip=ok`
- Partially verified (v44.00, in the editor): `A different state: CanUnequip for an item never put in the inventory, and after removing an equipped item with RemoveItem (side by side with the real Unequip)` → `never in an inventory: can=error real Unequip=error | equipped then RemoveItem: can=error isEquipped=false`
- Partially verified (v44.00, in the editor): `CanUnequip of an outside item / while equipped (is there no event?)` → `outside=error(1) equipped=ok events: add=1 remove=0 equip=1 unequip=0 changeInv=1(none->Inv) changeEq=1(t)`

## Notes
- CanUnequip succeeds even for an item that is not equipped.

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CanTakeOff(Item:item_component)<transacts>:logic =
    R := Item.CanUnequip()
    if (R.GetError[]):
        false
    else:
        true
```
