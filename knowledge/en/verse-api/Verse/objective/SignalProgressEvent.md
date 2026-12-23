# objective.SignalProgressEvent

> Summary: Signals `ProgressEvent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Signals `ProgressEvent`.
SignalProgressEvent<native><final><protected>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SignalProgressEvent twice without starting → number of ProgressEvent` → `activateEv=0 deactivateEv=0 completeEv=0 progressEv=0 state=Inactive`

## Example
```verse
using { /Verse.org/Progression }
counter_objective := class(objective):
    var Count:int = 0
    Bump()<transacts>:void =
        set Count += 1
        SignalProgressEvent()
```
