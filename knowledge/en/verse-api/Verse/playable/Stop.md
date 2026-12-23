# playable.Stop

> Summary: Pause, and reset to the initial state. Should pass the `Explicit` reason to the `StopEvent`. Should do nothing if `not IsPlaying`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Pause, and reset to the initial state.
# Should pass the `Explicit` reason to the `StopEvent`.
# Should do nothing if `not IsPlaying`.
Stop<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Stop before Play → Play → 0.2 seconds → Stop (state, seconds and events)` → `stopBeforePlay(ev play=0 pause=0 resume=0 stop=[]) afterStop(playing=false paused=false sec=0.000000) ev play=1 pause=0 resume=0 stop=[Explicit;]`
- Partially verified (v44.00, in the editor): `Play a timer with EndSeconds 0.3 → 0.5 seconds (StopEvent when it ends naturally)` → `end0.3s (playing=false paused=false sec=0.300000) ev play=1 pause=0 resume=0 stop=[Finished;]`

## Example
```verse
using { /Verse.org/Simulation }

Control(Target:playable):void =
    # 停止
    Target.Stop()
```
