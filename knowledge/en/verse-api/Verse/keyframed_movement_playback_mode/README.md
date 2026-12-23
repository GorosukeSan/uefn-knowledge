# keyframed_movement_playback_mode

> Summary: Controls how the animation plays back.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Controls how the animation plays back.
keyframed_movement_playback_mode<native><public> := class<abstract><computes><epic_internal>:
```

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

ModeFor(Repeat:logic, Back:logic):keyframed_movement_playback_mode =
    if (Repeat?):
        if (Back?) then pingpong_keyframed_movement_playback_mode{} else loop_keyframed_movement_playback_mode{}
    else:
        oneshot_keyframed_movement_playback_mode{}
```
