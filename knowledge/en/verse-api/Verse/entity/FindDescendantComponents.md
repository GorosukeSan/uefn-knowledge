# entity.FindDescendantComponents

> Summary: Finds all components attached to descendant entities to and including `InEntity` of type `component_type`. The order of the returned components is unspecified and subject to change.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all components attached to descendant entities to and including `InEntity` of type `component_type`.
# The order of the returned components is unspecified and subject to change.
(InEntity:entity).FindDescendantComponents<native><public>(component_type:castable_subtype(component))<transacts>:generator(component_type)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindDescendantComponents(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `probe_component on itself and a child → count` → `2`
