# objective.CanActivate

> Summary: Succeeds if this objective may be activated; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Succeeds if this objective may be activated; the default succeeds.
# Veto by returning errors.
CanActivate<native><native_callable><public>()<reads>:result(void, []objective_error)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default CanActivate → override it to refuse and Activate` → `default=ok vetoed=error(1;) activate=error(1;) state=Inactive log=[] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`
