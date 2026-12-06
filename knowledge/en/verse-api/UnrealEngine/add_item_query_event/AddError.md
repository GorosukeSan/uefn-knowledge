# add_item_query_event.AddError

> Summary: add_item_query_event.AddError
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
AddError<public>(Error:add_item_error):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItem / CanAddItem after AddError on add_item_query_event on both the inventory side and the item side` → `add=error(1) can=error items=0 | invVeto add=2 remove=0 equip=0 unequip=0 | itemVeto add=0 remove=0 equip=0 unequip=0`
