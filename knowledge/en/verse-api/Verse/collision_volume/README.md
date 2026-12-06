# collision_volume

> Summary: Collision Volumes represent the collision shapes of meshes. They can be detected by Overlap and Sweep queries and generate collisions in the physics simulation.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Collision Volumes represent the collision shapes of meshes. They can be detected by Overlap and Sweep queries and generate collisions in the physics simulation.
collision_volume<native><public> := class<abstract>:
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
- Partially verified (v44.00, in the editor): `Collidable and Queryable for a freshly created collision_sphere / collision_box` → `sphere=(collidable=true,queryable=true) box=(collidable=true,queryable=true)`
