# entity.RemoveFromParent

> Summary: Removes this entity from its parent. This is used to remove entities from the scene. * Components on this entity and its children will run through `OnEndSimulation` -> `OnRemovingFromScene`. * Entity can be added back later by using `NewParent.AddEntities`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Removes this entity from its parent. This is used to remove entities from the scene.
# * Components on this entity and its children will run through `OnEndSimulation` -> `OnRemovingFromScene`.
# * Entity can be added back later by using `NewParent.AddEntities`.
RemoveFromParent<native><final><public>():void
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `After RemoveFromParent of a child` → `children=0 hasParent=false sim=false`
- v44.00: `Put the removed child back with AddEntities` → `children=1 sim=true`
- v44.00: `RemoveFromParent a child that has a grandchild (state of the grandchild)` → `grandchildParentIsK=true grandchildSim=false`
- v44.00: `RemoveFromParent on an entity without a parent` → `no error`
- v44.00: `Attach probe_component to a child and RemoveFromParent, and check with the component lifecycle and the count under the simulation entity` → `simDesc before=33 after=32 log=Added,Begin,Simulate,End,Removing inScene=f` — second direction: children=0 hasParent=false sim=false
- v44.00: `Put the removed child (with a component) back with AddEntities and look at the component lifecycle and IsInScene` → `log=Added,Begin,Simulate,End,Removing,Added,Begin,Simulate inScene=t simulating=t descP=2` — Other direction: children=1 sim=true

## Specification
- Calling it on an entity with no parent (root or outside the scene) causes no error (matches the UEFN editor record).
- The removed entity, if simulating, goes through `EndSimulation` to `OnRemovingFromScene`. The component calls are End → Removing (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }

# 親から外す（シーンからも消える）
Detach(E:entity):void =
    E.RemoveFromParent()
```
