# objective.CanComplete

> Summary: Succeeds if this objective may be completed for `Reason`; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## Declaration
```verse
# Succeeds if this objective may be completed for `Reason`; the default succeeds.
# Veto by returning errors.
CanComplete<native><native_callable><public>(Reason:complete_objective_reason)<reads>:result(void, []objective_error)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- v44.00: `Default CanComplete after Activate → override to reject and Complete` → `default=ok complete=error(3;) state=Active log=[OnActivate(state=Active)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

blocked_error := class(objective_error){}

cancomplete_example := class(objective):
    Veto:blocked_error = blocked_error{}

    # Allow only when completing with success
    CanComplete<override>(Reason:complete_objective_reason)<reads>:result(void, []objective_error) =
        if (succeed_objective_reason[Reason]):
            MakeSuccess()
        else:
            MakeError(array{Veto})
```
