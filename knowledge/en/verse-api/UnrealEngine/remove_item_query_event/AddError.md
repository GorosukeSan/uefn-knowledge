# remove_item_query_event.AddError

> Summary: remove_item_query_event.AddError
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
AddError<public>(Error:remove_item_error):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddError to remove_item_query_event and RemoveItem` → `add=ok remove=error itemsAfter=1 | invVeto add=2 remove=1 equip=0 unequip=0 | itemVeto add=0 remove=1 equip=0 unequip=0`
