# quest.CanJoin

> Summary: Succeeds if `Participant` may join this quest under `Info`; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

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

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

full_error := class(quest_error){}

canjoin_example := class(quest):
    Veto:full_error = full_error{}

    # 参加できるのは Contribute が true の参加者だけ
    CanJoin<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        if (Info.Contribute?):
            MakeSuccess()
        else:
            MakeError(array{Veto})
```
