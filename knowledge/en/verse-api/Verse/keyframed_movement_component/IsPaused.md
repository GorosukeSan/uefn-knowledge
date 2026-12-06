# keyframed_movement_component.IsPaused

> Summary: Is the animation paused?
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Is the animation paused?
IsPaused<native><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `A 1-second movement: before Play → playing → Pause → Play → Stop` → `beforePlay=false playing=false afterPause=true afterResume=false afterStop=false`
