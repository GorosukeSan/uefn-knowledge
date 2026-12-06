# component.OnRemovingFromScene

> Summary: Called when the component is about to be removed from the scene. * Components are removed from a scene when the parent entity is removed from the scene. * `OnRemovingFromScene` is only called on components that have already had `OnAddedToScene` called.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
