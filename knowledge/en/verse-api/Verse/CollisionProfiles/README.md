# CollisionProfiles (module-level functions and values)

> Summary: Eight ready-made collision settings for common cases.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/CollisionProfiles`

## How to use it
Each name combines a group with a reaction. Start from `Stationary` for things that stay put or `Dynamic` for things that move, then pick `BlockAll` to collide, `OverlapAll` to detect only, or `IgnoreAll` to stay out of it.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }

# A sphere that detects overlaps without colliding
MakeSensorSphere(RadiusCentimeters:float):collision_sphere =
    collision_sphere{Radius := RadiusCentimeters, CollisionProfile := CollisionProfiles.DynamicOverlapAll}
```

To treat just one kind of object differently, build your own [collision_profile](../collision_profile/README.md). In a shape passed to `FindSweepHits` or `FindOverlapHits`, however, the profile did not change what is hit (v44.10 and v44.00). Filter the results with conditions instead ([Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md)).

## Values
| Name | Type | Description |
| --- | --- | --- |
| `StationaryIgnoreAll` | `collision_profile` | Static. Ignores everything |
| `StationaryOverlapAll` | `collision_profile` | Static. Detects overlaps only |
| `StationaryBlockAll` | `collision_profile` | Static. Collides with everything. The default for shapes |
| `DynamicIgnoreAll` | `collision_profile` | Moving. Ignores everything |
| `DynamicOverlapAll` | `collision_profile` | Moving. Detects overlaps only |
| `DynamicBlockAll` | `collision_profile` | Moving. Collides with everything |
| `StationaryBlockVisible` | `collision_profile` | Static. Collides with everything except `visibility`. For invisible walls and glass |
| `VisibilityOverlapAll` | `collision_profile` | For visibility checks. Detects overlaps only |

## Related
- [CollisionChannels](../CollisionChannels/README.md)
- [collision_sphere](../collision_sphere/README.md)
