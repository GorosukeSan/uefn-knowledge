# quest_reward_grant_event_data

> Summary: Delivered by `quest_reward.GrantEvent`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Delivered by `quest_reward.GrantEvent`.
quest_reward_grant_event_data<native><public> := struct<epic_internal>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Reward` | `Reward<native><public>:quest_reward` | The reward that was granted. |
| `Recipients` | `Recipients<native><public>:[](/Verse.org:)Progression.quest_membership` | The memberships the reward was issued to, which may be empty. |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
