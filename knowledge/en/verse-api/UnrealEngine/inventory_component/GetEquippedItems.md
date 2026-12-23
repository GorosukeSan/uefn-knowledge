# inventory_component.GetEquippedItems

> Summary: inventory_component.GetEquippedItems
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
GetEquippedItems<final><native><public>():[]entity
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetEquippedItems before and after Equip and after Unequip` → `before=0 afterEquip=1 isItem=true afterUnequip=0`
- Partially verified (v44.00, in the editor): `Equip 2 items in the same inventory one after another (is the first unequipped, or are both equipped?)` → `equip1=ok equip2=ok equippedCount=2 firstStill=t events: add=2 remove=0 equip=2 unequip=0 changeInv=1(none->Inv) changeEq=1(t)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Bag:inventory_component):void =
    Equipped := Bag.GetEquippedItems()
    Print("equipped: {Equipped.Length}")
```
