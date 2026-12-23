# has_quest_rewards

> Summary: Implemented by quests that carry a reward list.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Rewards` | `var<protected> Rewards<native><public>:[]quest_reward = external {}` | The rewards `GrantRewards` pays to eligible memberships. Write it with `SetRewards`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GrantRewards](GrantRewards.md) | Grants every reward in `Rewards`, in array order, to the memberships whose `Info` has `Receive` and that `CanReceive` ac |
| [PreviewRewards](PreviewRewards.md) | Returns what `GrantRewards` would grant right now. A reward whose `CanGrant` refuses is omitted, and an empty list is a |
| [SetRewards](SetRewards.md) | Replaces the reward list; nothing is granted and no event fires. |
| [CanReceive](CanReceive.md) | Succeeds if `Membership` may receive `Reward` from this quest; the default accepts everyone. A refusal drops that member |
