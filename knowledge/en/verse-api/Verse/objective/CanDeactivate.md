# objective.CanDeactivate

> Summary: Succeeds if this objective may be deactivated; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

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

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

sticky_error := class(objective_error){}

candeactivate_example := class(objective):
    Veto:sticky_error = sticky_error{}

    # 一度始めたら止められない
    CanDeactivate<override>()<reads>:result(void, []objective_error) =
        MakeError(array{Veto})
```
