# has_quest_rewards

> Summary: Implemented by quests that carry a reward list.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Implemented by quests that carry a reward list.
has_quest_rewards<native><public> := interface:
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
