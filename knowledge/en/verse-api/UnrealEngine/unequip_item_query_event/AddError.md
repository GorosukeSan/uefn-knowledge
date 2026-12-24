# unequip_item_query_event.AddError

> Summary: unequip_item_query_event.AddError
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
AddError<public>(Error:unequip_item_error):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Equip → Unequip after AddError on unequip_item_query_event` → `equip=ok unequip=error isEquipped=true | invVeto add=2 remove=0 equip=1 unequip=1 | itemVeto add=0 remove=0 equip=1 unequip=1`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

full_error := class(unequip_item_error){}

adderror_example := class<final_super>(component):
    Reject:full_error = full_error{}

    # Receive the query event, add an error and reject
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Query := unequip_item_query_event[SceneEvent]):
            Query.AddError(Reject)
        false
```
