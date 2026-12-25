# CollisionChannels

> Summary: Six types that sort things into groups for collision. Used when you build your own `collision_profile`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/CollisionChannels`

## When to use it
Use them when the reaction should depend on the other side, such as stopping only moving things or letting only the camera through.

If everything should react the same way, [CollisionProfiles](../CollisionProfiles/README.md) has eight ready-made settings. Look there first and build your own only when none fits.

## How to use it
Channels come up in two places: deciding which group you belong to, and checking which group the other side belongs to. To check, cast as in `CollisionChannels.dynamic[Channel]`.

```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Blocks only moving things and lets the rest through
BlockOnlyDynamic(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.dynamic[Channel]):
        return collision_interaction.Block
    collision_interaction.Ignore

DynamicStopper():collision_profile =
    collision_profile{Channel := CollisionChannels.stationary{}, GetChannelInteraction := BlockOnlyDynamic}
```
(type-checked, v44.10)

Put the finished profile into `CollisionProfile` of a shape such as `collision_sphere`. The function returns one of three values: `Ignore`, `Overlap` (only notice the overlap) or `Block`.

## Kinds
| Name | What is known |
| --- | --- |
| `stationary` | Own channel of the ready-made profiles starting with `Stationary` |
| `dynamic` | Own channel of the ready-made profiles starting with `Dynamic` |
| `visibility` | Used by `VisibilityOverlapAll`, for visibility testing |
| `camera` | The digest has an example that lets only the camera through |
| `avatar` | No description in the digest |
| `physics` | No description in the digest |

These six are all there is for now, and you cannot add your own.

## Behavior and notes
In a shape passed to `FindSweepHits` or `FindOverlapHits`, the profile did not change what is hit (v44.10 and v44.00). Filter the results with conditions instead ([Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md)).

According to the digest, the reaction is the weaker of the two sides' settings. Even if you return `Block`, the other side passes through if it says `Ignore`. When something is not stopped as expected, check the other side's profile too.

The eight ready-made profiles use only `stationary`, `dynamic` and `visibility` as their own channel (v44.00).

To make a wall that stops people, use a mesh instead ([Making an invisible wall](../../../uefn/02_SceneGraphDesign/MeshCollision.md)). Shapes such as `collision_sphere` are ranges for queries and do not become walls.

## Declaration
```verse
stationary<native><public> := class(collision_channel):
dynamic<native><public> := class(collision_channel):
avatar<native><public> := class(collision_channel):
visibility<native><public> := class(collision_channel):
camera<native><public> := class(collision_channel):
physics<native><public> := class(collision_channel):
```

## Related
- [collision_channel](../collision_channel/README.md)
- [collision_profile](../collision_profile/README.md)
