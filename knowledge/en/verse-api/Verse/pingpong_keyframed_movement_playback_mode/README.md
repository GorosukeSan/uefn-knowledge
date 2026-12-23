# pingpong_keyframed_movement_playback_mode

> Summary: Play continuously reversing direction at each end.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Play continuously reversing direction at each end.
pingpong_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play Up+100 / 0.4 seconds with pingpong and look after 0.9 seconds (the outbound leg of the second round trip)` → `after0.9s up=25.399723`

## Specification
- UEFN editor record: making Up+100 a 0.3 second (linear) `PingPong`, after 0.45 seconds → `pingpong@0.45s up=44.178037 playing=true` (on the way back; it does not stop).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 100cm 上へ行って戻る往復を続ける
Shuttle(Mover:keyframed_movement_component):void =
    Mover.SetKeyframes(
        array{keyframed_movement_delta{Transform := transform{Translation := vector3{Up := 100.0}}, Duration := 1.0}},
        pingpong_keyframed_movement_playback_mode{})
    Mover.Play()
```
