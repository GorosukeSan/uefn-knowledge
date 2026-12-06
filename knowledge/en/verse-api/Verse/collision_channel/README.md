# collision_channel

> Summary: Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
collision_channel<native><public> := class<concrete><epic_internal>:
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Kind of each Channel in CollisionProfiles` → `channels=stationary stationary stationary dynamic dynamic dynamic stationary visibility `
