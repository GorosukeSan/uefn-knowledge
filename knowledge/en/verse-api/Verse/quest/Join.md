# quest.Join

> Summary: Adds `Participant` with `Info` to this quest and returns the new membership; a refusal returns an error, and a `CanJoin` veto returns that guard's own errors.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Adds `Participant` with `Info` to this quest and returns the new membership; a refusal returns an error, and a `CanJoin` veto returns that guard's own errors.
(/Verse.org/Progression/quest:)Join<native><final><public>(Participant:quest_participant, Info:quest_participant_info)<transacts>:result(quest_membership, []quest_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Join twice with the same participant on a quest not started → result, contents of the collection, called functions and events` → `first=ok(c=1o=1r=1) second=error(engine;) coll.quests=1(this=1) coll.participants=1(this=1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
- Partially verified (v44.00, in the editor): `Activate → Join → Complete → Join with another participant` → `activate=ok join=ok(c=1o=1r=1) complete=ok joinAfterComplete=error(engine;) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q.OnComplete(succeed),P.OnComplete(succeed),C.OnComplete(succeed)]`

## Specification (declarations)
- Editor record: Joining twice with the same participant gives an engine-side error the second time. Even a different participant cannot Join a quest that is already Complete. `Contribute`, `Observe` and `Receive` of the participation info go into the membership as the default `true` (`c=1o=1r=1`).

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

JoinAs(Q:quest, Ag:agent)<transacts>:void =
    Pt := agent_quest_participant{Agent := Ag}
    R := Q.Join(Pt, quest_participant_info{})
    if (M := R.GetSuccess[]):
        Print("joined")
```
