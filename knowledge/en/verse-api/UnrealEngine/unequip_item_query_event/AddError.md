# unequip_item_query_event.AddError

> Summary: unequip_item_query_event.AddError
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
AddError<public>(Error:unequip_item_error):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Equip → Unequip after AddError on unequip_item_query_event` → `equip=ok unequip=error isEquipped=true | invVeto add=2 remove=0 equip=1 unequip=1 | itemVeto add=0 remove=0 equip=1 unequip=1`
