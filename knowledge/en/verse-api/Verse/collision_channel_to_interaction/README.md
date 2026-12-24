# collision_channel_to_interaction

> Summary: A name for the type of a function that takes the other side's channel and returns how to react. It sets the shape of the function you put in `GetChannelInteraction` on a [collision_profile](../collision_profile/README.md).
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
You only write this name when you want to take such a function as an argument. Normally you write a function with the right shape and pass it straight to `GetChannelInteraction`.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }

# Builds a setting for a moving object from just the reaction function
MakeMovingProfile(React:collision_channel_to_interaction):collision_profile =
    collision_profile{Channel := CollisionChannels.dynamic{}, GetChannelInteraction := React}

BlockExceptCamera(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.camera[Channel]):
        collision_interaction.Ignore
    else:
        collision_interaction.Block

MakeCameraFriendlyProfile():collision_profile =
    MakeMovingProfile(BlockExceptCamera)
```

The function must be `<computes>`, so you cannot pass one that reads a variable to decide.

## Declaration
```verse
# An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
collision_channel_to_interaction<public> := type {_(:collision_channel)<computes>:collision_interaction}
```

## Related
- [collision_interaction](../collision_interaction/README.md)
