# quest_collection.OnComplete

> Summary: Called once when a quest in this collection completes.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called once when a quest in this collection completes.
OnComplete<native><native_callable><protected>(Quest:quest, Reason:complete_objective_reason)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate with no participants → Complete(fail)` → `noParticipant log=[Q.OnComplete(fail),C.OnComplete(fail)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
