# collision_channel

> Summary: The type that says which group an object belongs to for collision. In practice you use the six in [CollisionChannels](../CollisionChannels/README.md).
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
It appears in two places when you build your own [collision_profile](../collision_profile/README.md). To choose your own group, write `CollisionChannels.dynamic{}`; to test the other side's group, cast with `CollisionChannels.dynamic[Channel]`.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }

# Whether it is a moving object
IsMoving(Channel:collision_channel)<computes><decides>:void =
    CollisionChannels.dynamic[Channel]
```

## Behavior and notes
The eight ready-made settings in [CollisionProfiles](../CollisionProfiles/README.md) only use `stationary`, `dynamic` and `visibility` as their own channel. To put something in `camera`, `avatar` or `physics`, build your own `collision_profile`.

You cannot add a new channel by inheriting from this type.

## Declaration
```verse
# Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
collision_channel<native><public> := class<concrete><epic_internal>:
```

## Related
- [collision_profile](../collision_profile/README.md)
