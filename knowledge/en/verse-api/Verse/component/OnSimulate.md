# component.OnSimulate

> Summary: Called when the component begins simulating within the scene. * Use this to add asynchronous/suspends update logic for a component. * `OnBeginSimulation` is guaranteed to run before `OnSimulate`. * `OnSimulate` will be cancelled before `OnEndSimulation`
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
