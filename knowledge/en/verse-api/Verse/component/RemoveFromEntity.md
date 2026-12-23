# component.RemoveFromEntity

> Summary: Removes the component from the entity. * Removed components are removed from the scene and can only be added back to the same entity. * Flows through `OnEndSimulation`-> `OnRemovingFromScene`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Removes the component from the entity.
# * Removed components are removed from the scene and can only be added back to the same entity.
# * Flows through `OnEndSimulation`-> `OnRemovingFromScene`.
RemoveFromEntity<native><final><public>():void
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFromEntity a component during simulation` → `log=Added,Begin,Simulate,End,Removing inScene=false stillGet=false`
- Partially verified (v44.00, in the editor): `On an entity with two components, probe_component and probe_component2, RemoveFromEntity only one and look at the other, the number of GetComponents, and re-AddComponents` → `count before=3 after=2 otherInScene=t readded=3 log=Added,Begin,Simulate,End,Removing,Added,Begin,Simulate` — second direction: removing a component during simulation gave End,Removing and IsInScene=false
- Verified (v44.00, in the editor; 2 ways: the lifecycle record (End, Removing), and the number of GetComponents and IsInScene of the remaining component)

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    Retire():void =
        RemoveFromEntity()
```
