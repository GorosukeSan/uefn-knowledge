# quest.CanJoin

> Summary: Succeeds if `Participant` may join this quest under `Info`; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Succeeds if `Participant` may join this quest under `Info`; the default succeeds.
# Veto by returning errors.
CanJoin<native><native_callable><public>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default CanJoin → override to reject and Join` → `default=ok join=error(1;) coll.quests=1(this=0) coll.participants=0(this=-1) log=[] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
