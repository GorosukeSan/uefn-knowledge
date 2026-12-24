# collision_channel_to_interaction

> Summary: An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
collision_channel_to_interaction<public> := type {_(:collision_channel)<computes>:collision_interaction}
```

## Behavior in the editor
- v44.00: `Extract GetChannelInteraction of StationaryOverlapAll into a variable and call it` → `overlapAll(stationary)=O overlapAll(dynamic)=O`

## Specification
- UEFN editor record: taking `GetChannelInteraction` of `StationaryOverlapAll` into a variable and calling it gives `O` for both stationary and dynamic. A function value can be put in a variable and passed.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Block only for dynamic, Overlap for the rest
DynamicOnlyBlocks(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.dynamic[Channel]):
        return collision_interaction.Block
    collision_interaction.Overlap

Func():collision_channel_to_interaction = DynamicOnlyBlocks
```
