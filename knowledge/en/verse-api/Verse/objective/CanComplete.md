# objective.CanComplete

> Summary: Succeeds if this objective may be completed for `Reason`; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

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
- Partially verified (v44.00, in the editor): `Default CanComplete after Activate → override to reject and Complete` → `default=ok complete=error(3;) state=Active log=[OnActivate(state=Active)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`
