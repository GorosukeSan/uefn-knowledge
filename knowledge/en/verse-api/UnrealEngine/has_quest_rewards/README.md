# has_quest_rewards

> Summary: The interface for quests that carry a list of rewards. [basic_quest](../basic_quest/README.md) implements it, so you normally use it from there.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## How to use it
This lists the names of the rewards a player will get, before the quest is done.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ShowRewards(Quest:has_quest_rewards, Memberships:[]quest_membership):void =
    for (Reward -> Recipients : Quest.PreviewRewards(Memberships), Recipients.Length > 0):
        Print(Reward.Name)
```

`PreviewRewards` only looks; it gives nothing. Rewards that cannot be given right now are left out.

## Behavior and notes
### Rewards are given automatically
With `basic_quest`, rewards are given on success. Calling `GrantRewards` yourself as well pays twice.

For a quest that does not use `basic_quest`, call `GrantRewards` yourself. Among the memberships you pass, only those whose `Receive` is `true` are paid.

### When only some fail
Even if `GrantRewards` returns an error, the rewards that went through stay given. Starting over because of the error would give those again.

### Refusing a certain person a certain reward
Override `CanReceive(membership, reward)` to hold back one reward from one person. Other people and other rewards are not affected.

## Declaration
```verse
# Implemented by quests that carry a reward list.
has_quest_rewards<native><public> := interface:
    # Grants every reward in `Rewards`, in array order, to the memberships whose `Info` has `Receive` and that `CanReceive` accepts for it, and returns the recipients of each reward whose `Grant` succeeded.
    # An error means not everything was granted: rewards whose `Grant` succeeded stay granted, and the errors are every failing `Grant`'s, concatenated.
    GrantRewards<final><native_callable><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:result([quest_reward][](/Verse.org:)Progression.quest_membership, []quest_reward_error) = external {}

    # Returns what `GrantRewards` would grant right now.
    # A reward whose `CanGrant` refuses is omitted, and an empty list is a reward that pays nobody.
    PreviewRewards<final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<reads>:[quest_reward][](/Verse.org:)Progression.quest_membership = external {}

    # Replaces the reward list; nothing is granted and no event fires.
    SetRewards<native_callable><public>(InRewards:[]quest_reward)<transacts>:void = external {}

    # Succeeds if `Membership` may receive `Reward` from this quest; the default accepts everyone.
    # A refusal drops that membership from that reward's list and is not an error.
    CanReceive<public>(Membership:(/Verse.org:)Progression.quest_membership, Reward:quest_reward)<reads>:result(void, []quest_reward_error) = external {}

    # The rewards `GrantRewards` pays to eligible memberships.
    # Write it with `SetRewards`.
    var<protected> Rewards<native><public>:[]quest_reward = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Rewards` | `[]quest_reward` | The rewards. Change them with `SetRewards` |

## Functions
| Function | Description |
| --- | --- |
| `SetRewards` | Replaces the list. Nothing is given yet and no event fires |
| `PreviewRewards` | Returns who would receive what right now |
| `GrantRewards` | Gives all the rewards in list order and returns who received each |
| `CanReceive` | Whether that person may receive that reward |

## Related
- [quest_reward](../quest_reward/README.md)
- [basic_quest](../basic_quest/README.md)
