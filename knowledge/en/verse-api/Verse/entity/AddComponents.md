# entity.AddComponents

> Summary: Adds the provided components to the entity. * A component should only be added to the entity it was constructed with. Adding it to a different entity is not supported and should not be relied upon. * If a component is not allowed to be added to this entity it is skipped. Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the added component has achieved the corresponding phase. * Components are added following these rules: 1. All components are added to the entity child list. 2. All components have `OnAddedToScene` called (if this entity is in the scene). 3. All components have `OnBeginSimulation` called (if this entity is simulating).
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Adds the provided components to the entity.
# * A component should only be added to the entity it was constructed with. Adding it to a different entity is not supported and should not be relied upon.
# * If a component is not allowed to be added to this entity it is skipped.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the added component has achieved the corresponding phase.
# * Components are added following these rules:
# 1. All components are added to the entity child list.
# 2. All components have `OnAddedToScene` called (if this entity is in the scene).
# 3. All components have `OnBeginSimulation` called (if this entity is simulating).
AddComponents<native><final><public>(Components:[]component):void
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddComponents to an entity in the simulation → lifecycle after one frame` → `log=Added,Begin,Simulate inScene=true simulating=true`
- Partially verified (v44.00, in the editor): `Lifecycle right after AddComponents (same frame)` → `log=Added,Begin,Simulate`
- Partially verified (v44.00, in the editor): `AddComponents a component of the same type twice` → `count=2 p1InScene=true p2InScene=false get=P1`
- Partially verified (v44.00, in the editor): `AddComponents to an entity that is not in the scene` → `log= inScene=false`
- Partially verified (v44.00, in the editor): `Y.AddComponents a component created with Entity := X` → `onY=true onX=false Entity=X:false`
- Partially verified (v44.00, in the editor): `AddComponents first to an entity not in the scene, then see the lifecycle when it is later added to the simulation entity with AddEntities` → `log=Added,Begin,Simulate inScene=t simulating=t` — second direction: AddComponents on an entity in simulation gave Added,Begin,Simulate
- Partially verified (v44.00, in the editor): `Pass two of the same type in a single AddComponents(array{P1, P2}) and check with GetComponents, FindDescendantComponents and IsInScene` → `count=2 find=1 p1InScene=t p2InScene=f get=P1` — second direction: with AddComponents split into two calls, count=2 p1InScene=true p2InScene=false get=P1
- Verified (v44.00, in the editor; 2 ways: the lifecycle record, and the numbers of GetComponents and FindDescendantComponents)

## Specification
- The digest rules: (1) add all components as children of the entity, (2) call `OnAddedToScene` if the entity is in the scene, (3) call `OnBeginSimulation` if the entity is simulating. In this order (UEFN editor record: `Added,Begin,Simulate`).
- Components that are not allowed to be added are skipped (digest). However, a second one of the same base family is not skipped: it enters the entity's list as a second item and does not enter the scene (UEFN editor record: `count=2 p1InScene=true p2InScene=false`).
- A component is meant to be attached to the `Entity` it was created with. Attaching it to another entity is unsupported and must not be relied on (digest). In the UEFN editor record, doing `Y.AddComponents` with a component created with `Entity := X` put it in Y, not in X, and the component's `Entity` was no longer X.

## Example
```verse
using { /Verse.org/SceneGraph }

score_component := class<final_super>(component):
    var Score:int = 0

# 実行時に component を足す
AddScore(E:entity):void =
    E.AddComponents(array{score_component{Entity := E}})
```
