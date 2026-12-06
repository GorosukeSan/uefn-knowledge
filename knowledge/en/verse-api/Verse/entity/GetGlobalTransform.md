# entity.GetGlobalTransform

> Summary: Returns the global transform of this entity, in the case the entity does not have a transform_component it will return the transform of the first parent that has a transform. From <predicts> code on a client, a transform that follows an origin other than an entity, itself or through an ancestor, refuses the read: a resimulation never rewinds what such an origin follows.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the global transform of this entity, in the case the entity does not have a transform_component it will return the transform of the first parent that has a transform. From <predicts> code on a client, a transform that follows an origin other than an entity, itself or through an ancestor, refuses the read: a resimulation never rewinds what such an origin follows.
(InEntity:entity).GetGlobalTransform<native><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetGlobalTransform(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetGlobalTransform().Translation of entity{}` → `(L=0.000000,U=0.000000,F=0.000000)`
