# entity.SetGlobalTransform

> Summary: Sets the global transform of this entity, in the case the entity does not have a transform_component it will create one and set its global transform, except from <predicts> code on a client, which can't add one: give the entity its transform_component outside <predicts>. From <predicts> code on a client it moves the local copy, which the replicated transform later confirms or corrects, unless something outside Scene Graph drives that transform, such as a character's movement, or it follows an origin, itself or through an ancestor, where the write is refused.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets the global transform of this entity, in the case the entity does not have a transform_component it will create one and set its global transform, except from <predicts> code on a client, which can't add one: give the entity its transform_component outside <predicts>. From <predicts> code on a client it moves the local copy, which the replicated transform later confirms or corrects, unless something outside Scene Graph drives that transform, such as a character's movement, or it follows an origin, itself or through an ancestor, where the write is refused.
(InEntity:entity).SetGlobalTransform<native><public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.SetGlobalTransform(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Place a child of parent (100,2000,0) at Global (150,2000,30)` → `global=(L=150.000000,U=2000.000000,F=30.000000) local=(L=50.000000,U=0.000000,F=30.000000)`
- Partially verified (v44.00, in the editor): `Reverse direction: SetLocalTransform (50,0,30) on a child of parent (100,2000,0) and read GetGlobalTransform` → `global=(L=150.000000,U=2000.000000,F=30.000000) local=(L=50.000000,U=0.000000,F=30.000000)` — second direction: placing the child at Global (150,2000,30) gave Local (50,0,30)
