# playable.Play

> Summary: Begin updating from the starting state. Subsequent calls to Play() should restart.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Begin updating from the starting state. Subsequent calls to Play() should restart.
Play<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Play on a timer → 0.3 seconds → Play again (do the seconds go back)` → `before(playing=false paused=false) after0.3s(playing=true paused=false sec=0.301000) replay(sec=0.000000) ev play=1 pause=0 resume=0 stop=[Explicit;]`

## Example
```verse
using { /Verse.org/Simulation }

Control(Target:playable):void =
    # Play
    Target.Play()
```
