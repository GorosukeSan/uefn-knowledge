# entity.FindDescendantEntitiesWithComponent

> Summary: Finds all descendant entities including `InEntity` containing a component of type `component_type`. The order of the returned entities is unspecified and subject to change.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all descendant entities including `InEntity` containing a component of type `component_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntitiesWithComponent<native><public>(component_type:castable_subtype(component))<transacts>:generator(entity)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindDescendantEntitiesWithComponent(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `probe_component on itself and one child → count (does it include itself)` → `2`
