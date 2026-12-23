# entitlement_quest_reward

> Summary: Grants an entitlement to each eligible participant.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Grants an entitlement to each eligible participant.
entitlement_quest_reward<native><public> := class(quest_reward):
    # The entitlement type to grant.
    Entitlement<native><public>:concrete_subtype(entitlement)

    # Quantity per participant; `1` by default, not clamped or validated.
    Quantity<native><public>:int = external {}

    # Skips memberships whose participant is not a player agent.
    OnGrant<override><native><final>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:void
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Entitlement` | `Entitlement<native><public>:concrete_subtype(entitlement)` | The entitlement type to grant. |
| `Quantity` | `Quantity<native><public>:int = external {}` | Quantity per participant; `1` by default, not clamped or validated. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnGrant](OnGrant.md) | Skips memberships whose participant is not a player agent. |
