# collision_channel_to_interaction

> Summary: An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
collision_channel_to_interaction<public> := type {_(:collision_channel)<computes>:collision_interaction}
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Extract GetChannelInteraction of StationaryOverlapAll into a variable and call it` → `overlapAll(stationary)=O overlapAll(dynamic)=O`

## Specification
- UEFN editor record: taking `GetChannelInteraction` of `StationaryOverlapAll` into a variable and calling it gives `O` for both stationary and dynamic. A function value can be put in a variable and passed.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# dynamic だけ Block、あとは Overlap
DynamicOnlyBlocks(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.dynamic[Channel]):
        return collision_interaction.Block
    collision_interaction.Overlap

Func():collision_channel_to_interaction = DynamicOnlyBlocks
```
