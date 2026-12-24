# objective.Deactivate

> Summary: Stops this objective; returns an error when it is not running, otherwise the errors `CanDeactivate` returned.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## Declaration
```verse
# Stops this objective; returns an error when it is not running, otherwise the errors `CanDeactivate` returned.
Deactivate<native><final><public>()<transacts>:result(void, []objective_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `Deactivate without starting → Activate and then Deactivate` → `whileInactive=error(engine;) afterActivate=ok state=Inactive log=[OnActivate(state=Active),OnDeactivate(state=Inactive)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Stop(O:objective)<transacts>:logic =
    R := O.Deactivate()
    # Error if it is not running
    if (R.GetSuccess[]):
        true
    else:
        false
```
