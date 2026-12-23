# objective.Complete

> Summary: Reports this objective as complete for `Reason`; returns an error when its type refuses the report, otherwise the errors `CanComplete` returned.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Reports this objective as complete for `Reason`; returns an error when its type refuses the report, otherwise the errors `CanComplete` returned.
Complete<native><final><public>(Reason:complete_objective_reason)<transacts>:result(void, []objective_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Complete(succeed) without starting` → `whileInactive=ok state=Complete log=[OnComplete(succeed,state=Complete)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`
- Partially verified (v44.00, in the editor): `Activate → Complete(succeed) → Complete(fail) again` → `first=ok state=Complete second=ok stateAfter2=Complete log=[OnActivate(state=Active),OnComplete(succeed,state=Complete),OnComplete(fail,state=Complete)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## Example
```verse
using { /Verse.org/Progression }
Finish(O:objective)<transacts>:void =
    O.Complete(succeed_objective_reason{})
```
