# collision_channel

> Summary: Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
collision_channel<native><public> := class<concrete><epic_internal>:
```

## Behavior in the editor
- v44.00: `Kind of each Channel in CollisionProfiles` → `channels=stationary stationary stationary dynamic dynamic dynamic stationary visibility `

## Specification
- The 8 constants of `CollisionProfiles` use only 3 kinds of channel: stationary (3 + `StationaryBlockVisible`), dynamic (3), visibility (`VisibilityOverlapAll`) (UEFN editor record: `channels=stationary stationary stationary dynamic dynamic dynamic stationary visibility`). No constant uses `avatar` / `camera` / `physics` as its own channel.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Whether it is a camera channel
IsCamera(Channel:collision_channel):logic =
    if (CollisionChannels.camera[Channel]) then true else false
```

## Related
- [CollisionChannels](../CollisionChannels/README.md)
