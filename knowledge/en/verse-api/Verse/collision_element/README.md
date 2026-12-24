# collision_element

> Summary: The common type for single shapes such as spheres and boxes. You receive it as `TargetVolume` in query results.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
To create a shape, use [collision_sphere](../collision_sphere/README.md), [collision_box](../collision_box/README.md), [collision_capsule](../collision_capsule/README.md) or [collision_point](../collision_point/README.md). You mostly write this type's name in a function that accepts any of them.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Lets the caller pass a sphere, a box or any other shape as the area
CountTouching<public>(Center:entity, Area:collision_element)<transacts>:int =
    Others := for:
        Hit : Center.FindOverlapHits(Center.GetGlobalTransform(), Area)
        Hit.TargetMeshHandle.GetEntity[] <> Center
    do:
        Hit
    Others.Length
```

## Behavior and notes
- Changing `CollisionProfile` does not filter what you find. In v44.00, a shape set to `IgnoreAll` still got results from both `FindOverlapHits` and `FindSweepHits`. Filter the results by your own conditions.
- `TargetVolume` is not always a sphere or box when a mesh is hit. According to the digest it can be a triangle, so expect casts such as `collision_sphere[Hit.TargetVolume]` to fail.

## Declaration
```verse
# Base class for collision_volumes that consist of a single volume with a single collision_profile and collision_material for the whole volume. This covers most volume types used in queries and physics, except compound types like a mesh. A query will always return an element rather than a general volume. For example when colliding with a mesh, the element will be a collision_triangle, which is a collision_element and has a single material, rather than a collision_triangle_mesh, which is not an element and has a material palette.
collision_element<native><public> := class<abstract>(collision_volume):
    # The collision_profile for this volume.
    var CollisionProfile<public>:collision_profile = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CollisionProfile` | `collision_profile` | How it interacts with other things in physics. |

## Related
- [collision_volume](../collision_volume/README.md)
- [collision_profile](../collision_profile/README.md)
