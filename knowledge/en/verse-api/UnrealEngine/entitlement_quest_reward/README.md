# entitlement_quest_reward

> Summary: Gives an [entitlement](../entitlement/README.md) as a quest reward. The giving is already written; you only choose what and how many.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## How to use it
This makes a reward that gives three of an entitlement, such as a potion.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Marketplace }
using { /UnrealEngine.com/Progression }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

MakeItemReward(Item:concrete_subtype(entitlement), RewardName:message, RewardIcon:texture):quest_reward =
    entitlement_quest_reward:
        Entitlement := Item
        Quantity := 3
        Name := RewardName
        Description := RewardName
        ShortDescription := RewardName
        Icon := RewardIcon
```

Pass the class name to `Entitlement`, not a value. The class has to be `<concrete>`.

## Behavior and notes
- `Quantity` is used as is, without any check, so do not pass zero or a negative number. If you leave it out, it is 1.
- Participants that are not players, such as NPCs, are skipped.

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
| Field | Type | Description |
| --- | --- | --- |
| `Entitlement` | `concrete_subtype(entitlement)` | The entitlement class to give |
| `Quantity` | `int` | How many each person gets. 1 by default |

## Functions
| Function | Description |
| --- | --- |
| `OnGrant` | Gives it to the participants. You cannot override it |

## Related
- [quest_reward](../quest_reward/README.md)
- [entitlement](../entitlement/README.md)
