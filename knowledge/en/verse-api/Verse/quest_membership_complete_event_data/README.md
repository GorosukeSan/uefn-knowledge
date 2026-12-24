# quest_membership_complete_event_data
> Summary: What `CompleteEvent` on a [quest_participant](../quest_participant/README.md) sends: the membership in the completed quest and the reason.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
It arrives once per participant, which suits showing that person's result or counting it in their record.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# Waits until one of the participant's quests ends and tells whether they get a reward
WatchReward(Participant:quest_participant)<suspends>:void =
    Data := Participant.CompleteEvent.Await()
    if:
        succeed_objective_reason[Data.Reason]
        Data.Membership.Info.Receive?
    then:
        Print("Reward granted")
```

Read the quest from `Membership.Quest` and the role from `Membership.Info`.

## Declaration
```verse
# Delivered by `quest_participant.CompleteEvent`.
quest_membership_complete_event_data<native><public> := struct<epic_internal>:
    # This participant's membership in the quest that completed.
    Membership<native><public>:quest_membership

    # Why the quest completed.
    Reason<native><public>:complete_objective_reason
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Membership` | `quest_membership` | This participant's membership in the completed quest. |
| `Reason` | `complete_objective_reason` | Why it completed. |

## Related
- [quest_participant](../quest_participant/README.md)
- [quest_membership](../quest_membership/README.md)
- [quest_complete_event_data](../quest_complete_event_data/README.md)
