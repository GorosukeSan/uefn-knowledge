# quest_reward_grant_event_data

> Summary: What arrives when a reward is given: which reward, and who received it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## How to use it
You receive it from `GrantEvent` on a [quest_reward](../quest_reward/README.md). This logs how many people received it.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Simulation }

WatchReward(Reward:quest_reward):cancelable =
    Reward.GrantEvent.Subscribe(OnGranted)

OnGranted(Data:quest_reward_grant_event_data):void =
    if (Data.Recipients.Length > 0):
        Print("Recipients: {Data.Recipients.Length}")
```

The event may also arrive with an empty `Recipients` when nobody could receive the reward. Check it before you show a message.

## Declaration
```verse
# Delivered by `quest_reward.GrantEvent`.
quest_reward_grant_event_data<native><public> := struct<epic_internal>:
    # The reward that was granted.
    Reward<native><public>:quest_reward

    # The memberships the reward was issued to, which may be empty.
    Recipients<native><public>:[](/Verse.org:)Progression.quest_membership
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Reward` | `quest_reward` | The reward that was given |
| `Recipients` | `[]quest_membership` | Who received it |

## Related
- [quest_reward](../quest_reward/README.md)
