# objective.OnDeactivate

> Summary: Called when this objective stops.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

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
- Partially verified (v44.00, in the editor): `Order of the functions called on Activate → Deactivate` → `log=[OnActivate(state=Active),OnDeactivate(state=Inactive)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ondeactivate_example := class(objective):
    # 停止されたときに呼ばれる
    OnDeactivate<override>()<transacts>:void =
        Print("objective stopped")
```
