# component.OnSimulate

> Summary: Called when the component begins simulating within the scene. * Use this to add asynchronous/suspends update logic for a component. * `OnBeginSimulation` is guaranteed to run before `OnSimulate`. * `OnSimulate` will be cancelled before `OnEndSimulation`
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Called when the component begins simulating within the scene.
# * Use this to add asynchronous/suspends update logic for a component.
# * `OnBeginSimulation` is guaranteed to run before `OnSimulate`.
# * `OnSimulate` will be cancelled before `OnEndSimulation`
OnSimulate<native_callable><protected>()<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFromParent the entity 0.1 seconds after attaching → lifecycle record` → `log=Added,Begin,Simulate,End,Removing`
- Verified (v44.00, in the editor; the call-order record and the loop count not increasing after termination): `Record component.IsInScene, entity.IsInScene and IsSimulating inside and outside the callbacks (before adding → after adding → after removing)` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        defer:
            Print("cleanup (OnEndSimulation より先)")
        Sleep(0.0)   # 兄弟の OnBeginSimulation を待つ
        loop:
            Sleep(1.0)
```
