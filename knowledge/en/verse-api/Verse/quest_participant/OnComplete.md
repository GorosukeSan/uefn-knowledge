# quest_participant.OnComplete

> Summary: Called after a quest this participant is in has completed.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called after a quest this participant is in has completed.
OnComplete<native><native_callable><protected>(Quest:quest, Info:quest_participant_info, Reason:complete_objective_reason)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate → Complete(succeed) with two participants` → `log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q.OnComplete(succeed),P.OnComplete(succeed),P.OnComplete(succeed),C.OnComplete(succeed)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## Specification (declarations)
- Editor record: with 2 participants in the same quest, it is called once per participant (2 times in total), then `OnComplete` of the collection once (`Q.OnComplete, P, P, C.OnComplete`).

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class(quest_participant):
    OnComplete<override>(Quest:quest, Info:quest_participant_info, Reason:complete_objective_reason)<transacts>:void =
        Print("quest completed")
```
