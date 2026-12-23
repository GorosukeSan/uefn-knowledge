# collision_channel

> Summary: Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
collision_channel<native><public> := class<concrete><epic_internal>:
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Kind of each Channel in CollisionProfiles` → `channels=stationary stationary stationary dynamic dynamic dynamic stationary visibility `

## Specification
- The 8 constants of `CollisionProfiles` use only 3 kinds of channel: stationary (3 + `StationaryBlockVisible`), dynamic (3), visibility (`VisibilityOverlapAll`) (UEFN editor record: `channels=stationary stationary stationary dynamic dynamic dynamic stationary visibility`). No constant uses `avatar` / `camera` / `physics` as its own channel.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# camera チャンネルかどうか
IsCamera(Channel:collision_channel):logic =
    if (CollisionChannels.camera[Channel]) then true else false
```
