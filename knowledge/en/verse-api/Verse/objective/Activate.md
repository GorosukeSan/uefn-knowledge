# objective.Activate

> Summary: Starts this objective; returns an error when it is already running or its type refuses to start it, otherwise the errors `CanActivate` returned.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Starts this objective; returns an error when it is already running or its type refuses to start it, otherwise the errors `CanActivate` returned.
Activate<native><final><public>()<transacts>:result(void, []objective_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate twice on a new objective → result, State, called functions and number of events` → `before=Inactive first=ok second=error(engine;) state=Active log=[OnActivate(state=Active)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`
- Partially verified (v44.00, in the editor): `Activate → Activate again after Complete` → `activate=ok complete=ok activateAfterComplete=error(engine;) state=Complete log=[OnActivate(state=Active),OnComplete(succeed,state=Complete)]`

## Example
```verse
using { /Verse.org/Progression }
Start(O:objective)<transacts>:logic =
    R := O.Activate()
    if (R.GetSuccess[]) then true else false
```
