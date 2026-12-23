# quest.SetCollection

> Summary: Moves this quest and its memberships into `InCollection`; no `JoinEvent` or `AbandonEvent` fires.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Moves this quest and its memberships into `InCollection`; no `JoinEvent` or `AbandonEvent` fires.
SetCollection<native><final><public>(InCollection:quest_collection)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetCollection(C2) after Join → contents of the old and new collections and the functions called` → `collection=C2 old:coll.quests=0(this=-1) coll.participants=0(this=-1) new:coll.quests=1(this=1) coll.participants=1(this=1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## Specification (declarations)
- Editor record: doing `SetCollection(C2)` after Join calls neither `OnJoin` nor `OnAbandon` on either the old or new collection; `Quests` and `Participants` of the old collection are 0, and it moves to the new collection.

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Move(Q:quest, Target:quest_collection)<transacts>:void =
    # JoinEvent・AbandonEvent は発火しない
    Q.SetCollection(Target)
```
