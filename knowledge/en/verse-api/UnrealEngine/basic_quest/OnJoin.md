# basic_quest.OnJoin

> Summary: Called when a participant joins this quest; enrolls `agent_quest_participant` memberships as `Objective` contributors when `Info` has `Contribute` and that `Objective` tracks them.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Called when a participant joins this quest; enrolls `agent_quest_participant` memberships as `Objective` contributors when `Info` has `Contribute` and that `Objective` tracks them.
OnJoin<override><native><native_callable>(Participant:(/Verse.org:)Progression.quest_participant, Info:(/Verse.org:)Progression.quest_participant_info)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Join → Abandon` → `log=[join,abandon]`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onjoin_example := class<abstract>(basic_quest):
    OnJoin<override>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void =
        (super:)OnJoin(Participant, Info)
        Print("quest joined")
```
