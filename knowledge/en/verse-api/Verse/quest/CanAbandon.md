# quest.CanAbandon

> Summary: Succeeds if `Participant` may abandon this quest; `Info` is the participation the dropped membership held, and the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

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

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

no_quit_error := class(quest_error){}

canabandon_example := class(quest):
    Veto:no_quit_error = no_quit_error{}

    # 放棄を拒否する
    CanAbandon<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        MakeError(array{Veto})
```
