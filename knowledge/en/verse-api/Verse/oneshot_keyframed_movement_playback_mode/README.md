# oneshot_keyframed_movement_playback_mode

> Summary: Play once and stop.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Play once and stop.
oneshot_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play Up+100 / 0.2 seconds as oneshot and check after 0.5 seconds` → `after0.5s up=100.000000 playing=false`

## Specification
- UEFN editor record: Up+100 over 0.5 seconds, linear, `OneShot` → `midUp=53.430854 playingMid=true endUp=100.000000 playingEnd=false` (after 0.25 and 0.85 seconds).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

OnDone():void = {}

PlayOnce(Mover:keyframed_movement_component, Deltas:[]keyframed_movement_delta):void =
    Mover.FinishedEvent.Subscribe(OnDone)
    Mover.SetKeyframes(Deltas, oneshot_keyframed_movement_playback_mode{})
    Mover.Play()
```
