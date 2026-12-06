# component.OnEndSimulation

> Summary: Called when the component ends simulation within the scene. * Simulation ends on a component when the experience resets, the parent entity is removed from the scene. * Cached TickEvents cancelables should be canceled in `OnEndSimulation`. * `OnSimulate` task will be canceled before `OnEndSimulation` is called. * `OnEndSimulation` is only called on components that have already had `OnBeginSimulation` called.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
