# component.OnAddedToScene

> Summary: Called when the component is added to the scene by parenting it under the simulation entity or another entity already in the scene. * Querying for components in the scene is valid after this phase completes.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Called when the component is added to the scene by parenting it under the simulation entity or another entity already in the scene.
# * Querying for components in the scene is valid after this phase completes.
OnAddedToScene<native><native_callable><protected>():void
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add to an entity outside the scene → put that entity in the scene → after 0.1 seconds` → `notInScene= afterEntityJoined=Added,Begin,Simulate`
- Verified (v44.00, in the editor; the call-order record and the values of IsInScene and IsSimulating read inside them): `Record component.IsInScene, entity.IsInScene and IsSimulating inside and outside the callbacks (before adding → after adding → after removing)` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnAddedToScene<override>():void =
        (super:)OnAddedToScene()
        Print("in scene: {if (IsInScene[]) then "yes" else "no"}")
```
