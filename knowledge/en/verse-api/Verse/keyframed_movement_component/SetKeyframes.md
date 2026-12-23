# keyframed_movement_component.SetKeyframes

> Summary: Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
SetKeyframes<native><public>(RelativeKeyframes:[]keyframed_movement_delta, PlaybackMode:keyframed_movement_playback_mode):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `HasValidAnimation, Duration, and IsPlaying before and after SetKeyframes` → `beforeSet=invalid afterSet=valid duration=0.500000 playing=false`
- Partially verified (v44.00, in the editor): `Up+100 / 0.3 seconds with pingpong → position after 0.45 seconds` → `pingpong@0.45s up=44.178037 playing=true`

## Specification
- If `PlaybackMode` is `OneShot`, `Duration` (`?float`) holds the total of the segments; if `Loop` / `PingPong`, it is empty (UEFN editor record: `duration=0.500000`).
- The round-trip length of `PingPong` is 2 times `SingleDirectionAnimationDuration` (`fmod(t, 2D)`), and `Loop` is 1 times. UEFN editor record: making Up+100 a 0.3 second `PingPong`, 0.45 seconds later it was at `up=44.178037` on the way back.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 上がって下がる往復。呼んだ時点の位置が基準
Bob(Mover:keyframed_movement_component):void =
    Mover.SetKeyframes(
        array{
            keyframed_movement_delta{Transform := transform{Translation := vector3{Up := 50.0}, Scale := vector3{}}, Duration := 0.5, Easing := ease_in_out_cubic_bezier_easing_function{}},
            keyframed_movement_delta{Transform := transform{Translation := vector3{Up := -50.0}, Scale := vector3{}}, Duration := 0.5, Easing := ease_in_out_cubic_bezier_easing_function{}}},
        pingpong_keyframed_movement_playback_mode{})
    Mover.Play()
```
