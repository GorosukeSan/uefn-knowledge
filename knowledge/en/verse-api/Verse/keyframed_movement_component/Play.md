# keyframed_movement_component.Play

> Summary: Begin or resume playback.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Begin or resume playback.
Play<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Up+100 over 0.5 seconds (linear, oneshot) → after 0.25 seconds and after 0.85 seconds` → `midUp=53.430854 playingMid=true endUp=100.000000 playingEnd=false`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

OnPlayed():void = {}

Start(Mover:keyframed_movement_component):void =
    Mover.PlayedEvent.Subscribe(OnPlayed)
    if (Mover.HasValidAnimation[]):
        Mover.Play()
```
