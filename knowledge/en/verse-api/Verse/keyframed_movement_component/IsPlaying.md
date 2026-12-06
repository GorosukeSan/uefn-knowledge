# keyframed_movement_component.IsPlaying

> Summary: Is the animation currently playing?
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Is the animation currently playing?
IsPlaying<native><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `A 1-second movement: before Play → after 0.2 seconds → during Pause → after resuming with Play and finishing` → `beforePlay=false playing=true paused=false afterFinish=false`
