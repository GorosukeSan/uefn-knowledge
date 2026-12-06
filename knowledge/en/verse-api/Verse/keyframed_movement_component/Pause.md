# keyframed_movement_component.Pause

> Summary: Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused.
Pause<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Pause a 1-second movement at 0.3 seconds → after another 0.3 seconds` → `pausedAt=30.054690 after0.3s=30.054690 isPaused=true isPlaying=false`
