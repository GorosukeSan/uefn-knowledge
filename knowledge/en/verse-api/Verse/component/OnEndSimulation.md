# component.OnEndSimulation

> Summary: Called when the component ends simulation within the scene. * Simulation ends on a component when the experience resets, the parent entity is removed from the scene. * Cached TickEvents cancelables should be canceled in `OnEndSimulation`. * `OnSimulate` task will be canceled before `OnEndSimulation` is called. * `OnEndSimulation` is only called on components that have already had `OnBeginSimulation` called.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Called when the component ends simulation within the scene.
# * Simulation ends on a component when the experience resets, the parent entity is removed from the scene.
# * Cached TickEvents cancelables should be canceled in `OnEndSimulation`.
# * `OnSimulate` task will be canceled before `OnEndSimulation` is called.
# * `OnEndSimulation` is only called on components that have already had `OnBeginSimulation` called.
OnEndSimulation<native><native_callable><protected>():void
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add, then RemoveFromParent the entity after 0.1 seconds` → `log=Added,Begin,Simulate,End,Removing`
- Verified (v44.00, in the editor; the call-order record and the values of IsInScene and IsSimulating read inside them): `Record component.IsInScene, entity.IsInScene and IsSimulating inside and outside the callbacks (before adding → after adding → after removing)` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnEndSimulation<override>():void =
        Print("end")
        (super:)OnEndSimulation()
```
