# timer.SetSeconds

> Summary: Sets the timer's position.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Sets the timer's position.
SetSeconds<public>(NewSeconds:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetSeconds(5) on a stopped timer → Play and SetSeconds(5) → 0.2 seconds` → `setWhileStopped=5.000000 setWhilePlaying+0.2s=5.200000`

## Example
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

setseconds_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 10.0}
        T.SetSeconds(4.0)
        Print("timer: {T.GetSeconds()}")
```
