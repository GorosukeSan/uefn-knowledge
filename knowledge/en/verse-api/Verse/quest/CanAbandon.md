# quest.CanAbandon

> Summary: Succeeds if `Participant` may abandon this quest; `Info` is the participation the dropped membership held, and the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Succeeds if `Participant` may abandon this quest; `Info` is the participation the dropped membership held, and the default succeeds.
# Veto by returning errors.
CanAbandon<native><native_callable><public>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `After Join, default CanAbandon → override it to refuse and Abandon` → `default=ok abandon=error(2;) coll.quests=1(this=1) coll.participants=1(this=1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin]`
