# quest.CanJoin

> Summary: Succeeds if `Participant` may join this quest under `Info`; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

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
- v44.00: `Default CanJoin → override to reject and Join` → `default=ok join=error(1;) coll.quests=1(this=0) coll.participants=0(this=-1) log=[] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

full_error := class(quest_error){}

canjoin_example := class(quest):
    Veto:full_error = full_error{}

    # Only participants whose Contribute is true can join
    CanJoin<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        if (Info.Contribute?):
            MakeSuccess()
        else:
            MakeError(array{Veto})
```
