# keyframed_movement_component.IsPlaying

> Summary: Is the animation currently playing?
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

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

## Specification
- It fails while paused (`IsPlaying` and `IsPaused` never succeed at the same time: `IsPaused` has `!bPlaying` as a condition). UEFN editor record: `beforePlay=false playing=true paused=false afterFinish=false` (fails before playing, succeeds while playing, fails during Pause and after finishing).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 再生中ならトグルで止める、止まっていれば動かす
Toggle(Mover:keyframed_movement_component):void =
    if (Mover.IsPlaying[]):
        Mover.Pause()
    else:
        Mover.Play()
```
