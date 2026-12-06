# pingpong_keyframed_movement_playback_mode

> Summary: Play continuously reversing direction at each end.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Play continuously reversing direction at each end.
pingpong_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play Up+100 / 0.4 seconds with pingpong and look after 0.9 seconds (the outbound leg of the second round trip)` → `after0.9s up=25.399723`
