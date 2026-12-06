# oneshot_keyframed_movement_playback_mode

> Summary: Play once and stop.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Play once and stop.
oneshot_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play Up+100 / 0.2 seconds as oneshot and check after 0.5 seconds` → `after0.5s up=100.000000 playing=false`
