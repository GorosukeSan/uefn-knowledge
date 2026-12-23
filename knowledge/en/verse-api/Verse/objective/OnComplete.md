# objective.OnComplete

> Summary: Called after this objective is complete, possibly more than once.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called after this objective is complete, possibly more than once.
OnComplete<native><native_callable><protected>(Reason:complete_objective_reason)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate → Complete(fail), reason of OnComplete and State` → `log=[OnActivate(state=Active),OnComplete(fail,state=Complete)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class(objective):
    # 完了後に呼ばれる。複数回呼ばれることがある
    OnComplete<override>(Reason:complete_objective_reason)<transacts>:void =
        if (succeed_objective_reason[Reason]):
            Print("objective succeeded")
        else:
            Print("objective failed")
```
