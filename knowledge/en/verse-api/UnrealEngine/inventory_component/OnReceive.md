# inventory_component.OnReceive

> Summary: inventory_component.OnReceive
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
OnReceive<override><native>(SceneEvent:scene_event):logic
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Behavior summary
- A component attached to the item's entity never received the AddItem query (add_item_query_event) (addQ=0). This does not match the digest's "also sent downward from the item's entity".

## Behavior in the editor
- v44.00: `Consumed when SendDown / SendUp of an unrelated event on an entity with an inventory` → `sendDown(probe_event)=false sendUp(probe_event)=false itemsAfter=0`
- v44.00: `Query events received by a component attached to the inventory entity (Add → Equip → Unequip → Remove)` → `spyOnInventoryEntity: find=0:- addQ=2(mine) removeQ=1 equipQ=1 unequipQ=1`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onreceive_example := class(inventory_component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        # 既定の処理に任せる
        (super:)OnReceive(SceneEvent)
```
