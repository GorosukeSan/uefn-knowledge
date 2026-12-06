# component.OnBeginSimulation

> Summary: Called when the component begins simulating within the scene. * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately. * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Called when the component begins simulating within the scene.
# * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately.
# * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
OnBeginSimulation<native><native_callable><protected>():void
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Order of the hooks 0.1 seconds after adding to an entity in the scene` → `log=Added,Begin,Simulate`
