# entity.SetOrigin

> Summary: Sets the origin of this entity, in the case the entity does not have a transform_component it will create one and set its origin. This method fails if it recognized dependency recursion.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets the origin of this entity, in the case the entity does not have a transform_component it will create one and set its origin. This method fails if it recognized dependency recursion.
(InEntity:entity).SetOrigin<native><public>(NewOrigin:origin)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.SetOrigin(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set origin to T (300,2000,0) and Local (0,0,10)` → `global=(L=300.000000,U=2000.000000,F=10.000000) hasOrigin=true`
- Partially verified (v44.00, in the editor): `Move the origin's T later (does it follow)` → `global=(L=50.000000,U=2000.000000,F=10.000000)`
