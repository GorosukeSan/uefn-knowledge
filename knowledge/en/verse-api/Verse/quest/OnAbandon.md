# quest.OnAbandon

> Summary: Called when a participant abandons this quest.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called when a participant abandons this quest.
OnAbandon<native><native_callable><protected>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Order of calls for Join → Abandon` → `log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,C.OnAbandon,P.OnAbandon(c=1o=1r=1),Q.OnAbandon(c=1o=1r=1)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## Specification (declarations)
- Editor record: on Abandon the call order is `OnAbandon` of the collection → `OnAbandon` of the participant → `OnAbandon` of the quest (the reverse of Join).

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onabandon_example := class(quest):
    OnAbandon<override>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void =
        Print("quest abandoned")
```
