# quest.OnJoin

> Summary: Called when a participant joins this quest.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called when a participant joins this quest.
OnJoin<native><native_callable><protected>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Join with info where Observe is false → order of calls on quest / collection / participant` → `log=[Q.OnJoin(c=1o=0r=1),P.OnJoin(c=1o=0r=1),C.OnJoin] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## Specification (declarations)
- Editor record: on Join the call order is `OnJoin` of the quest → `OnJoin` of the participant → `OnJoin` of the collection.

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onjoin_example := class(quest):
    OnJoin<override>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void =
        Print("quest joined")
```
