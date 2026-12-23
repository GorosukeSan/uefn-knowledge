# keyframed_movement_component.Play

> Summary: Begin or resume playback.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Begin or resume playback.
Play<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Up+100 over 0.5 seconds (linear, oneshot) → after 0.25 seconds and after 0.85 seconds` → `midUp=53.430854 playingMid=true endUp=100.000000 playingEnd=false`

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
