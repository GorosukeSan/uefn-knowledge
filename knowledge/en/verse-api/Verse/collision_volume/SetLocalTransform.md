# collision_volume.SetLocalTransform

> Summary: Set the transform of this volume in the space of its owner (usually a component on an entity)
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Set the transform of this volume in the space of its owner (usually a component on an entity)
SetLocalTransform<public>(NewLocalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `SetLocalTransform → GetLocalTransform on a standalone collision_sphere` → `(L=1.000000,U=2.000000,F=3.000000)`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

Raise(Volume:collision_volume)<transacts>:void =
    # Shift 100cm above the owner
    Volume.SetLocalTransform(transform{Translation := vector3{Up := 100.0}})
```
