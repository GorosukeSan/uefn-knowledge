# component.OnAddedToScene

> Summary: Called when the component is added to the scene by parenting it under the simulation entity or another entity already in the scene. * Querying for components in the scene is valid after this phase completes.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
