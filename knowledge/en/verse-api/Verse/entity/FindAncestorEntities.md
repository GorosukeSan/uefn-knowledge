# entity.FindAncestorEntities

> Summary: Finds all ancestor entities to `InEntity` of type `entity_type`. The order of the returned entities is unspecified and subject to change.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all ancestor entities to `InEntity` of type `entity_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindAncestorEntities<native><public>(entity_type:castable_subtype(entity))<transacts>:generator(entity_type)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindAncestorEntities(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Search from G in P(probe_entity) > K(entity) > G(probe_entity)` → `probe=1 entity=3`
