# loop_keyframed_movement_playback_mode

> Summary: Play once and repeat indefinitely.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Play once and repeat indefinitely.
loop_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play Up+100 / 0.4 seconds with loop and look after 0.6 seconds (does the relative movement accumulate or return)` → `after0.6s up=50.271937 playing=true`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 同じ区間を 2 つ並べて繰り返す
Spin(Mover:keyframed_movement_component, Step:keyframed_movement_delta):void =
    Mover.SetKeyframes(array{Step, Step}, loop_keyframed_movement_playback_mode{})
    Mover.Play()
```
