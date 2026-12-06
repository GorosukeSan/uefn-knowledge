# entity.RemoveFromParent

> Summary: Removes this entity from its parent. This is used to remove entities from the scene. * Components on this entity and its children will run through `OnEndSimulation` -> `OnRemovingFromScene`. * Entity can be added back later by using `NewParent.AddEntities`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
- Partially verified (v44.00, in the editor): `After RemoveFromParent of a child` → `children=0 hasParent=false sim=false`
- Partially verified (v44.00, in the editor): `Put the removed child back with AddEntities` → `children=1 sim=true`
- Partially verified (v44.00, in the editor): `RemoveFromParent a child that has a grandchild (state of the grandchild)` → `grandchildParentIsK=true grandchildSim=false`
- Partially verified (v44.00, in the editor): `RemoveFromParent on an entity without a parent` → `no error`
- Partially verified (v44.00, in the editor): `Attach probe_component to a child and RemoveFromParent, and check with the component lifecycle and the count under the simulation entity` → `simDesc before=33 after=32 log=Added,Begin,Simulate,End,Removing inScene=f` — second direction: children=0 hasParent=false sim=false
- Partially verified (v44.00, in the editor): `Put the removed child (with a component) back with AddEntities and look at the component lifecycle and IsInScene` → `log=Added,Begin,Simulate,End,Removing,Added,Begin,Simulate inScene=t simulating=t descP=2` — Other direction: children=1 sim=true
