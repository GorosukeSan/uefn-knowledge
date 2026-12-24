# quest_reward

> Summary: One reward from a quest. Extend it and write how to give it in `OnGrant`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## How to use it
This reward adds coins for each recipient.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# Coins kept for the round
coin_book := class:
    var Coins:[agent]int = map{}

    Add(Agent:agent, Amount:int)<transacts>:void =
        Current := Coins[Agent] or 0
        if (set Coins[Agent] = Current + Amount) {}

coin_reward := class(quest_reward):
    Book:coin_book
    Amount:int

    OnGrant<override>(Memberships:[]quest_membership)<transacts>:void =
        for:
            Membership : Memberships
            Participant := agent_quest_participant[Membership.Participant]
        do:
            Book.Add(Participant.Agent, Amount)
```

`OnGrant` receives all the recipients in a single call, not one call for each, so loop over them with `for`.

When you create one, also pass `Name`, `Description`, `ShortDescription` and `Icon`. Leaving any of them out gives error 3600.

## Behavior and notes
### Some functions are not allowed
`OnGrant` is `<transacts>`, so it cannot call anything that cannot be undone. Calling a device function such as the score manager's `Activate` gives error V3512. Subscribe to the reward's `GrantEvent` and call it there instead.

### Adding conditions
There are two ways to refuse, with different results.

| Function to override | When it refuses |
| --- | --- |
| `CanGrant` | Nobody receives it and `Grant` returns an error |
| `CanReceive` | Only that person is left out. `Grant` still succeeds |

Use `CanGrant` for "this reward is not available now" and `CanReceive` for "not for those who already have it". Even when `CanReceive` left everyone out, `OnGrant` was called once with an empty array (v44.00).

### Giving it yourself
Rewards in a [basic_quest](../basic_quest/README.md) are given automatically. Call `Grant` only outside a quest. If the same person appears twice in the list, they receive it once (v44.00).

To show who would receive it beforehand, use `Preview`. It gives nothing.

## Declaration
```verse
# A unit of payout a quest hands to its memberships. Subclass it to grant anything: an item, currency, experience or an unlock.
# * Grant 100 gold to every participant set to receive when the quest completes.
# * Unlock the next area for the whole server.
# * Grant a bonus reward to participants whose membership `Info` matches a condition.
quest_reward<native><public> := class<abstract><unique><castable>(has_icon, has_description):
    # Grants this reward over `Memberships` and returns the ones it handed to `OnGrant`: asks `CanGrant`, keeps the memberships `CanReceive` accepts, collapses duplicates and hands that set to `OnGrant`.
    # A `CanGrant` refusal is the only error: nothing is delivered and the guard's own errors come back.
    Grant<native><final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:result([](/Verse.org:)Progression.quest_membership, []quest_reward_error)

    # Returns the memberships `Grant` would pay right now; runs no payout and fires nothing.
    Preview<native><final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<reads>:[](/Verse.org:)Progression.quest_membership

    # Succeeds if this reward may be granted at all; the default succeeds, and a veto is an error return.
    CanGrant<native><native_callable><public>()<reads>:result(void, []quest_reward_error)

    # Succeeds if `Membership` may receive this reward; the default succeeds, and a refusal drops that membership from the grant and is not an error on `Grant`.
    CanReceive<native><native_callable><public>(Membership:(/Verse.org:)Progression.quest_membership)<reads>:result(void, []quest_reward_error)

    # Delivers this reward over `Memberships`, the ones `CanReceive` accepted.
    OnGrant<native_callable><protected>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:void

    # Signaled after `Grant` handed its recipients to `OnGrant`.
    GrantEvent<native><final><public>:listenable(quest_reward_grant_event_data) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `GrantEvent` | `listenable(quest_reward_grant_event_data)` | The reward was given |

## Functions
| Function | Description |
| --- | --- |
| `OnGrant` | Where you write how to give it |
| `CanGrant` | Whether the reward may be given at all |
| `CanReceive` | Whether that person may receive it |
| `Grant` | Gives it and returns who received it |
| `Preview` | Returns who would receive it now |

## Related
- [basic_quest](../basic_quest/README.md)
- [entitlement_quest_reward](../entitlement_quest_reward/README.md)
- [quest_reward_grant_event_data](../quest_reward_grant_event_data/README.md)
