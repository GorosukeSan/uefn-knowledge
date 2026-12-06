# quest_collection.OnAbandon

> Summary: Called when a participant abandons a quest in this collection. Not called when `SetCollection` moves a quest out.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called when a participant abandons a quest in this collection.
# Not called when `SetCollection` moves a quest out.
OnAbandon<native><native_callable><protected>(Membership:quest_membership)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `OnAbandon of the collection on Join → Abandon` → `log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,C.OnAbandon,P.OnAbandon(c=1o=1r=1),Q.OnAbandon(c=1o=1r=1)] coll.quests=1(this=0) coll.participants=0(this=-1) ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
