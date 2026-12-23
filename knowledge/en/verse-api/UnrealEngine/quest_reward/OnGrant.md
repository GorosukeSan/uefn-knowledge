# quest_reward.OnGrant

> Summary: Delivers this reward over `Memberships`, the ones `CanReceive` accepted.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Delivers this reward over `Memberships`, the ones `CanReceive` accepted.
OnGrant<native_callable><protected>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Grant to one player → count of OnGrant and GrantEvent` → `calls=1 granted=1 event=1`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ongrant_example := class(quest_reward):
    OnGrant<override>(Memberships:[]quest_membership)<transacts>:void =
        Print("granting to {Memberships.Length}")
```
