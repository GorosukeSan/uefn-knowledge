# entity_origin.GetTransform

> Summary: entity_origin.GetTransform
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `entity_origin{Entity := T}.GetTransform()` → `(L=1.000000,U=2.000000,F=3.000000)`
