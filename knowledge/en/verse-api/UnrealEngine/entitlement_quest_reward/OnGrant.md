# entitlement_quest_reward.OnGrant

> Summary: Skips memberships whose participant is not a player agent.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Skips memberships whose participant is not a player agent.
OnGrant<override><native><final>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ongrant_example := class(entitlement_quest_reward):
    OnGrant<override>(Memberships:[]quest_membership)<transacts>:void =
        (super:)OnGrant(Memberships)
        Print("entitlement granted")
```
