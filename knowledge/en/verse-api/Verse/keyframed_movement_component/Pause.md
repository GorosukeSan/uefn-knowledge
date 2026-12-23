# keyframed_movement_component.Pause

> Summary: Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused.
Pause<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Pause a 1-second movement at 0.3 seconds → after another 0.3 seconds` → `pausedAt=30.054690 after0.3s=30.054690 isPaused=true isPlaying=false`

## Specification
- `Pause` does not rewind the entity's pose. It stops at the pose at that moment (UEFN editor record: stopped at 0.3 seconds, same value 0.3 seconds later).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 再生中だけ止める。止まっていたら何もしない
PauseIfPlaying(Mover:keyframed_movement_component):void =
    if (Mover.IsPlaying[]):
        Mover.Pause()
```
