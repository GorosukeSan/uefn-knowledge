# item_component.OnBeginSimulation

> Summary: item_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- Adding it as a child of an entity with an inventory does not automatically put it in the inventory (verified (v44.00, in the editor): 2 ways).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddEntities an item entity as a child of an entity with an inventory` → `childOfInventoryEntity: parentInv=none invItems=0`
- Partially verified (v44.00, in the editor): `Another way to observe, for contrast: check the state after AddEntities with FindItems / CanRemoveItem / Equip / the parent entity, and line it up against adding with PickUp[Inv]` → `AddEntities child: parentInv=none getItems=0 findItems=0 canRemove=error equip=error childOfInvEntity=true | control PickUp[Inv]=ok: parentInv=Inv getItems=1 findItems=1 canRemove=ok`
- Partially verified (v44.00, in the editor): `A different creation order: add inventory_component later to an entity that already has a child attached. When made a child of a nested inventory entity` → `child first, inventory added later: parentInv=none getItems=0 findItems=0 | child of a sub-inventory entity: parentInv=none sub.getItems=0 inv.findItems=1`
- Partially verified (v44.00, in the editor): `GetParentInventory and Equip of an item that entered the scene where there is no inventory` → `itemInSceneWithoutInventory parent=none equip=error`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(item_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("item ready")
```
