# timer.Stop

> Summary: Pause, and reset to the initial state. Passes the `Explicit` reason to the `StopEvent`. Does nothing if `not IsPlaying`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Pause, and reset to the initial state.
# Passes the `Explicit` reason to the `StopEvent`.
# Does nothing if `not IsPlaying`.
Stop<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Stop before Play → Play 0.2 seconds → Stop (seconds, state, and the reason for StopEvent)` → `stopBeforePlay=[] afterStop seconds=0.000000 playing=false paused=false stops=[Explicit]`

## Example
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

stop_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        T.Play()
        Sleep(1.0)
        # 一時停止して StartSeconds へ戻す
        T.Stop()
        Print("timer: {T.GetSeconds()}")
```
