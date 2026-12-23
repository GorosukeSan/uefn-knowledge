# quest_participant.OnAbandon

> Summary: Called as this participant abandons `Quest`, before the membership is removed; `Info` is the participation the dropped membership held.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Called as this participant abandons `Quest`, before the membership is removed; `Info` is the participation the dropped membership held.
OnAbandon<native><native_callable><protected>(Quest:quest, Info:quest_participant_info)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Join with Receive=false → Abandon` → `log=[Q.OnJoin(c=1o=1r=0),P.OnJoin(c=1o=1r=0),C.OnJoin,C.OnAbandon,P.OnAbandon(c=1o=1r=0),Q.OnAbandon(c=1o=1r=0)] coll.quests=1(this=0) coll.participants=0(this=-1)`

## Specification (declarations)
- `OnAbandon` in the digest: called before the membership is removed (`OnJoin` is after being added). The order in the editor is collection → participant → quest.

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onabandon_example := class(quest_participant):
    OnAbandon<override>(Quest:quest, Info:quest_participant_info)<transacts>:void =
        Print("leaving quest")
```
