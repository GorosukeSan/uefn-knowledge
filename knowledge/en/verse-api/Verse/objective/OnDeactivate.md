# objective.OnDeactivate

> Summary: Called when this objective stops.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called when this objective stops.
OnDeactivate<native><native_callable><protected>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- v44.00: `Order of the functions called on Activate → Deactivate` → `log=[OnActivate(state=Active),OnDeactivate(state=Inactive)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ondeactivate_example := class(objective):
    # Called when stopped
    OnDeactivate<override>()<transacts>:void =
        Print("objective stopped")
```
