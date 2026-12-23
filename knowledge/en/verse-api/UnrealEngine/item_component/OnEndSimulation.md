# item_component.OnEndSimulation

> Summary: item_component.OnEndSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFromParent on an entity that was added with AddItem` → `before=1 afterRemoveFromParent: invItems=1 parentInv=none`
- Partially verified (v44.00, in the editor): `Compare with different ways of removing: remove three items of the same inventory with Drop[] / RemoveItem / RemoveFromParent, and read GetItems and the parent inventory after each` → `before=3 | Drop[]=ok: getItems=2 parentInv=none | RemoveItem=ok: getItems=1 parentInv=none | RemoveFromParent on the 3rd: getItems=1 parentInv=none`
- Partially verified (v44.00, in the editor): `Another way to observe and another way to remove: read the state after RemoveFromParent with FindItems / typed GetItems / CanRemoveItem, then RemoveItem on what is left. Also when the inventory-side entity is removed` → `after item entity RemoveFromParent: findItems=1 getItemsTyped=1 canRemove=ok entityParent=none | then RemoveItem on it=ok: getItems=0 | inventory entity removed instead: getItems=1 parentInv=Inv itemEntityParent=has`
- Partially verified (v44.00, in the editor): `RemoveFromParent the inventory entity together with the equipped item` → `inventoryEntityRemoved: parentInv=has equipped=f events: add=1 remove=0 equip=1 unequip=1 changeInv=2(Inv->none) changeEq=2(f)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onendsimulation_example := class(item_component):
    OnEndSimulation<override>():void =
        Print("item ending")
        (super:)OnEndSimulation()
```
