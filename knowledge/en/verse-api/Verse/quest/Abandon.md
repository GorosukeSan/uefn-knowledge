# quest.Abandon

> Summary: Removes `Participant` from this quest; a refusal returns an error, and a `CanAbandon` veto returns that guard's own errors.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Removes `Participant` from this quest; a refusal returns an error, and a `CanAbandon` veto returns that guard's own errors.
Abandon<native><final><public>(Participant:quest_participant)<transacts>:result(void, []quest_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Abandon without joining → Join → Abandon twice` → `notJoined=error(engine;) afterJoin=ok again=error(engine;) coll.quests=1(this=0) coll.participants=0(this=-1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,C.OnAbandon,P.OnAbandon(c=1o=1r=1),Q.OnAbandon(c=1o=1r=1)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
