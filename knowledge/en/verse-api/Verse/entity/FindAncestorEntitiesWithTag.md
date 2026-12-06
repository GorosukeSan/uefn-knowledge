# entity.FindAncestorEntitiesWithTag

> Summary: Finds all ancestor entities to `InEntity` that has any tags of type `tag_type`. The order of the returned entities is unspecified and subject to change.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all ancestor entities to `InEntity` that has any tags of type `tag_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindAncestorEntitiesWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(entity)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindAncestorEntitiesWithTag(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `FindAncestorEntitiesWithTag from grandchild G (tag a on G, K and P) → count (does it include itself)` → `2`
