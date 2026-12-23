# component.IsInScene

> Summary: Succeeds if the component is currently in the scene. * After `OnAddedToScene` is called this call succeeds. * After `OnRemovingFromScene` is called this call fails.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if the component is currently in the scene.
# * After `OnAddedToScene` is called this call succeeds.
# * After `OnRemovingFromScene` is called this call fails.
IsInScene<native><final><public>()<decides><reads><predicts>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsInScene[] of a component that was only created` → `false`
- Partially verified (v44.00, in the editor): `How a component attached to entity{} changes before adding to the scene → after adding → after RemoveFromParent` → `detached=f attached=t removed=f` — second direction: a component that was only created is false
- Verified (v44.00, in the editor; agrees with both entity.IsInScene and the lifecycle record): `Record component.IsInScene, entity.IsInScene and IsSimulating inside and outside the callbacks (before adding → after adding → after removing)` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    Alive()<reads>:logic =
        if (IsInScene[]) then true else false
```
