# collision_volume.GetLocalTransform

> Summary: Get the transform of this volume in the space of its owner (usually a component on an entity)
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Get the transform of this volume in the space of its owner (usually a component on an entity)
GetLocalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetLocalTransform of a collision_box that was only created` → `(L=0.000000,U=0.000000,F=0.000000) scale=(L=1.000000,U=1.000000,F=1.000000)`
