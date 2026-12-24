# objective.OnActivate

> Summary: Called when this objective starts.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called when this objective starts.
OnActivate<native><native_callable><protected>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- v44.00: `Whether OnActivate is called on Activate (and the State when it is called)` → `activate=ok log=[OnActivate(state=Active)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onactivate_example := class(objective):
    # Called when started
    OnActivate<override>()<transacts>:void =
        Print("objective started")
```
