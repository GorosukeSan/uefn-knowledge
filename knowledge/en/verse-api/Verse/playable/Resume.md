# playable.Resume

> Summary: Resume updating. Calling Resume() when IsPaused = false should do nothing.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Resume updating. Calling Resume() when IsPaused = false should do nothing.
Resume<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Resume before Play → Play → Pause → Resume → after 0.2 seconds` → `resumeBeforePlay(playing=false paused=false) secAtPause=0.200000 after0.2sResume=0.401000 (playing=true paused=false) ev play=1 pause=1 resume=1 stop=[Explicit;]`

## Example
```verse
using { /Verse.org/Simulation }

Control(Target:playable):void =
    # Resume
    Target.Resume()
```
