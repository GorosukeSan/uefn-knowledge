# entity.GetOrigin

> Summary: Returns the origin of the entity in any, in the case the entity does not have a transform_component the method will fail
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the origin of the entity in any, in the case the entity does not have a transform_component the method will fail
(InEntity:entity).GetOrigin<native><public>()<transacts><decides>:origin
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetOrigin(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetOrigin[] of an entity with no SetOrigin` → `fail`
