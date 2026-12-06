# basic_quest.OnAbandon

> Summary: Called when a participant abandons this quest; withdraws an `agent_quest_participant` membership's `Objective` contribution, mirroring `OnJoin`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Called when a participant abandons this quest; withdraws an `agent_quest_participant` membership's `Objective` contribution, mirroring `OnJoin`.
OnAbandon<override><native><native_callable>(Participant:(/Verse.org:)Progression.quest_participant, Info:(/Verse.org:)Progression.quest_participant_info)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate → Join → Abandon` → `log=[activate,join,abandon]`
