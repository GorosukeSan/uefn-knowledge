# loop_keyframed_movement_playback_mode

> Summary: Play once and repeat indefinitely.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Play once and repeat indefinitely.
loop_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Behavior in the editor
- v44.00: `Play Up+100 / 0.4 seconds with loop and look after 0.6 seconds (does the relative movement accumulate or return)` → `after0.6s up=50.271937 playing=true`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# Place two copies of the same segment and repeat
Spin(Mover:keyframed_movement_component, Step:keyframed_movement_delta):void =
    Mover.SetKeyframes(array{Step, Step}, loop_keyframed_movement_playback_mode{})
    Mover.Play()
```
