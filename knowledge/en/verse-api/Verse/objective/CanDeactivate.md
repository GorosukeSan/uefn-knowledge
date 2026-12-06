# objective.CanDeactivate

> Summary: Succeeds if this objective may be deactivated; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Succeeds if this objective may be deactivated; the default succeeds.
# Veto by returning errors.
CanDeactivate<native><native_callable><public>()<reads>:result(void, []objective_error)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `After Activate, default CanDeactivate → override it to refuse and Deactivate` → `default=ok deactivate=error(2;) state=Active log=[OnActivate(state=Active)]`
