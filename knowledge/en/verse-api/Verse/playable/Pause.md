# playable.Pause

> Summary: Pause updating. Calling Pause() when IsPaused = true should do nothing.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Pause updating. Calling Pause() when IsPaused = true should do nothing.
Pause<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Play → 0.2 seconds → Pause twice → seconds after 0.3 seconds` → `paused(playing=true paused=true) secAtPause=0.201000 sec0.3sLater=0.201000 ev play=1 pause=1 resume=0 stop=[Explicit;]`

## Example
```verse
using { /Verse.org/Simulation }

Control(Target:playable):void =
    # Pause
    Target.Pause()
```
