# quest.OnComplete

> Summary: Called when this quest completes.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called when this quest completes.
OnComplete<override><native><native_callable>(Reason:complete_objective_reason)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate → Join → Complete(succeed) twice → order of calls and events` → `complete=ok again=error coll.quests=1(this=1) coll.participants=1(this=1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q.OnComplete(succeed),P.OnComplete(succeed),C.OnComplete(succeed)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## Specification (declarations)
- Editor record: on completion the call order is quest → participant → collection. A second `Complete` gives an error result.

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class(quest):
    OnComplete<override>(Reason:complete_objective_reason)<transacts>:void =
        (super:)OnComplete(Reason)
        Print("quest completed")
```
