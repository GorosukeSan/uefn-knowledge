# entity.ResetOrigin

> Summary: Resets the origin of this entity, which will now default to its parent
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Resets the origin of this entity, which will now default to its parent
(InEntity:entity).ResetOrigin<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ResetOrigin(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Origin, Global, and Local after ResetOrigin` → `hasOrigin=false global=(L=300.000000,U=2000.000000,F=10.000000) local=(L=300.000000,U=2000.000000,F=10.000000)`
