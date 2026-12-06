# quest_collection.OnJoin

> Summary: Called when a participant joins a quest in this collection. Not called when `SetCollection` moves a quest in.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called when a participant joins a quest in this collection.
# Not called when `SetCollection` moves a quest in.
OnJoin<native><native_callable><protected>(Membership:quest_membership)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Join two quests of the same collection` → `log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q2.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin] coll.quests=2(this=1) coll.participants=1(this=2) ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
