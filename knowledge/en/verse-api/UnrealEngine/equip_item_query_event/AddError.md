# equip_item_query_event.AddError

> Summary: equip_item_query_event.AddError
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
AddError<public>(Error:equip_item_error):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Equip after AddError on equip_item_query_event` → `equip=error isEquipped=false | invVeto add=2 remove=0 equip=1 unequip=0 | itemVeto add=0 remove=0 equip=1 unequip=0`
