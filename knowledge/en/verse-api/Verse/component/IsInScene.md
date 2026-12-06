# component.IsInScene

> Summary: Succeeds if the component is currently in the scene. * After `OnAddedToScene` is called this call succeeds. * After `OnRemovingFromScene` is called this call fails.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if the component is currently in the scene.
# * After `OnAddedToScene` is called this call succeeds.
# * After `OnRemovingFromScene` is called this call fails.
IsInScene<native><final><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsInScene[] of a component that was only created` → `false`
- Partially verified (v44.00, in the editor): `How a component attached to entity{} changes before adding to the scene → after adding → after RemoveFromParent` → `detached=f attached=t removed=f` — second direction: a component that was only created is false
