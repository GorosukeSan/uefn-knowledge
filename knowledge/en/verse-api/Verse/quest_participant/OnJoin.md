# quest_participant.OnJoin

> Summary: Called after this participant has joined `Quest`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called after this participant has joined `Quest`.
OnJoin<native><native_callable><protected>(Quest:quest, Info:quest_participant_info)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Join Q with Contribute=false and Q2 with the default` → `log=[Q.OnJoin(c=0o=1r=1),P.OnJoin(c=0o=1r=1),C.OnJoin,Q2.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
