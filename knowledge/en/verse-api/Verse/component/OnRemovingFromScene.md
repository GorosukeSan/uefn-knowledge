# component.OnRemovingFromScene

> Summary: Called when the component is about to be removed from the scene. * Components are removed from a scene when the parent entity is removed from the scene. * `OnRemovingFromScene` is only called on components that have already had `OnAddedToScene` called.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Called when the component is about to be removed from the scene.
# * Components are removed from a scene when the parent entity is removed from the scene.
# * `OnRemovingFromScene` is only called on components that have already had `OnAddedToScene` called.
OnRemovingFromScene<native><native_callable><protected>():void
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFromEntity the component 0.1 seconds after adding it` → `Added,Begin,Simulate,End,Removing inScene=false`
- Partially verified (v44.00, in the editor): `RemoveFromParent a parent whose child entity also has a component (are the child's hooks called too?)` → `parent=Added,Begin,Simulate,End,Removing child=Added,Begin,Simulate,End,Removing`
- Verified (v44.00, in the editor; the call-order record and the values of IsInScene and IsSimulating read inside them): `Record component.IsInScene, entity.IsInScene and IsSimulating inside and outside the callbacks (before adding → after adding → after removing)` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnRemovingFromScene<override>():void =
        Print("removing; still in scene: {if (IsInScene[]) then "yes" else "no"}")
        (super:)OnRemovingFromScene()
```
