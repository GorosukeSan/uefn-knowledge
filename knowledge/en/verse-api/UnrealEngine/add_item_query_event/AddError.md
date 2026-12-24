# add_item_query_event.AddError

> Summary: add_item_query_event.AddError
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
AddError<public>(Error:add_item_error):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `AddItem / CanAddItem after AddError on add_item_query_event on both the inventory side and the item side` → `add=error(1) can=error items=0 | invVeto add=2 remove=0 equip=0 unequip=0 | itemVeto add=0 remove=0 equip=0 unequip=0`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

full_error := class(add_item_error){}

adderror_example := class<final_super>(component):
    Reject:full_error = full_error{}

    # Receive the query event, add an error and reject
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Query := add_item_query_event[SceneEvent]):
            Query.AddError(Reject)
        false
```
