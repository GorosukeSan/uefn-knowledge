# entity.GetTransform

> Summary: Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transform_component`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transform_component`.
GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `An entity placed at (L=100,U=2000,F=300) and a local child at (F=50)` → `get=(L=100.000000,U=2000.000000,F=300.000000) global=(L=100.000000,U=2000.000000,F=300.000000) child=(L=100.000000,U=2000.000000,F=350.000000)`
- Partially verified (v44.00, in the editor): `An entity with Yaw 90° and Scale 2 / an entity not in the scene` → `rotDeg=90.000000 scaleF=2.000000 notInScene=(L=0.000000,U=0.000000,F=0.000000)`
