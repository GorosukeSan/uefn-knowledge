# loop_keyframed_movement_playback_mode

> Summary: Play once and repeat indefinitely.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Play once and repeat indefinitely.
loop_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play Up+100 / 0.4 seconds with loop and look after 0.6 seconds (does the relative movement accumulate or return)` → `after0.6s up=50.271937 playing=true`
