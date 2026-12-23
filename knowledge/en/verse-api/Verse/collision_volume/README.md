# collision_volume

> Summary: Collision Volumes represent the collision shapes of meshes. They can be detected by Overlap and Sweep queries and generate collisions in the physics simulation.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Collision Volumes represent the collision shapes of meshes. They can be detected by Overlap and Sweep queries and generate collisions in the physics simulation.
collision_volume<native><public> := class<abstract>:
    # Enable/disable collision on this volume.
    var Collidable<public>:logic = external {}

    # Enable/disable spatial queries against this volume.
    var Queryable<public>:logic = external {}

    # Get the transform of this volume in the space of its owner (usually a component on an entity)
    GetLocalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Set the transform of this volume in the space of its owner (usually a component on an entity)
    SetLocalTransform<public>(NewLocalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Collidable` | `var Collidable<public>:logic = external {}` | Enable/disable collision on this volume. |
| `Queryable` | `var Queryable<public>:logic = external {}` | Enable/disable spatial queries against this volume. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetLocalTransform](GetLocalTransform.md) | Get the transform of this volume in the space of its owner (usually a component on an entity) |
| [SetLocalTransform](SetLocalTransform.md) | Set the transform of this volume in the space of its owner (usually a component on an entity) |

## Behavior in the editor
- Verified (v44.10, in the editor): just creating and placing it, people cannot stand on it and it is not a wall. Use it as a shape to pass to `FindOverlapHits` / `FindSweepHits`. Rewriting `TargetVolume` obtained from a hit result does not change the original mesh (→ MeshCollision)
- Partially verified (v44.00, in the editor): `Collidable and Queryable for a freshly created collision_sphere / collision_box` → `sphere=(collidable=true,queryable=true) box=(collidable=true,queryable=true)`

## Specification
- In the editor: `Collidable` and `Queryable` of a `collision_sphere` / `collision_box` that was only created are both true.
