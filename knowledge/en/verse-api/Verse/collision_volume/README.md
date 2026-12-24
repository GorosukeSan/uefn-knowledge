# collision_volume

> Summary: The base type of all collision shapes.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It is the type that `FindOverlapHits` and `FindSweepHits` accept, and the type of `SourceVolume` in their results. What you create and pass is a [collision_sphere](../collision_sphere/README.md), [collision_box](../collision_box/README.md) or similar. You never create this type directly.

`Collidable` and `Queryable` here belong to a single shape. To change the collision of a mesh in the scene, for example to let players through a wall, use the fields of the same names on [mesh_component](../mesh_component/README.md).

## Behavior and notes
- Changing a shape taken from a result does not change the target. Results are copies (v44.10).
- A shape you create starts with both `Collidable` and `Queryable` set to `true`. Passing a sphere with `Queryable` set to `false` to `FindOverlapHits` made no difference (v44.00).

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
| Field | Type | Description |
| --- | --- | --- |
| `Collidable` | `logic` | Whether things collide with it. |
| `Queryable` | `logic` | Whether queries can find it. |

## Functions
| Function | Description |
| --- | --- |
| `GetLocalTransform` | Returns its transform relative to its owner. A newly created shape is at the origin with a scale of 1. |
| `SetLocalTransform` | Sets its transform relative to its owner. |

## Related
- [Making an invisible wall](../../../uefn/02_SceneGraphDesign/MeshCollision.md)
