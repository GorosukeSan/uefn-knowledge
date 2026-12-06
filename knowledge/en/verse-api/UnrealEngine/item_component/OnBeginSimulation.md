# item_component.OnBeginSimulation

> Summary: item_component.OnBeginSimulation
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddEntities an item entity as a child of an entity with an inventory` → `childOfInventoryEntity: parentInv=none invItems=0`
- Partially verified (v44.00, in the editor): `Another way to observe, for contrast: check the state after AddEntities with FindItems / CanRemoveItem / Equip / the parent entity, and line it up against adding with PickUp[Inv]` → `AddEntities child: parentInv=none getItems=0 findItems=0 canRemove=error equip=error childOfInvEntity=true | control PickUp[Inv]=ok: parentInv=Inv getItems=1 findItems=1 canRemove=ok`
- Partially verified (v44.00, in the editor): `A different creation order: add inventory_component later to an entity that already has a child attached. When made a child of a nested inventory entity` → `child first, inventory added later: parentInv=none getItems=0 findItems=0 | child of a sub-inventory entity: parentInv=none sub.getItems=0 inv.findItems=1`
