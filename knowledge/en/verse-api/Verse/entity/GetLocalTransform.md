# entity.GetLocalTransform

> Summary: Returns the local transform of this entity, in the case the entity does not have a transform_component it will return identity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the local transform of this entity, in the case the entity does not have a transform_component it will return identity
(InEntity:entity).GetLocalTransform<native><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetLocalTransform(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Local of an entity directly under the simulation entity (Global = (5,6,7))` → `(L=5.000000,U=6.000000,F=7.000000)`
- Partially verified (v44.00, in the editor): `SetLocalTransform (5,6,7) and then read GetLocalTransform and GetGlobalTransform (reverse the direction of Set)` → `local=(L=5.000000,U=6.000000,F=7.000000) global=(L=5.000000,U=6.000000,F=7.000000)` — Other direction: placing Global (5,6,7) gives Local (5,6,7)
