# timer.Pause

> Summary: Pause updating. Calling `Pause()` when `IsPaused = true` does nothing.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Pause updating. Calling `Pause()` when `IsPaused = true` does nothing.
Pause<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play → 0.2 seconds → Pause → another 0.3 seconds` → `paused seconds=0.201000 playing=true paused=true | 0.3s later seconds=0.201000`

## Example
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

pause_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        T.Play()
        Sleep(1.0)
        T.Pause()
```
