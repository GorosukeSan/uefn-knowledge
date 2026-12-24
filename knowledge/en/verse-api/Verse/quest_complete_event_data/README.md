# quest_complete_event_data
> Summary: What `CompleteEvent` on a [quest_collection](../quest_collection/README.md) sends: the completed quest and the reason.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Any quest of the collection reaches the same event, so use `Quest` to tell them apart. Cast it to your own quest type, as in `party_quest[Data.Quest]`, to use its members.

It arrives once regardless of the number of participants. For work per person, receive [quest_membership_complete_event_data](../quest_membership_complete_event_data/README.md) instead. [quest_collection](../quest_collection/README.md) has a subscription example.

## Declaration
```verse
# Delivered by `quest_collection.CompleteEvent`.
quest_complete_event_data<native><public> := struct<epic_internal>:
    # The quest that completed.
    Quest<native><public>:quest

    # Why it completed.
    Reason<native><public>:complete_objective_reason
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Quest` | `quest` | The completed quest. |
| `Reason` | `complete_objective_reason` | Why it completed. Cast it to tell success from failure. |

## Related
- [quest_collection](../quest_collection/README.md)
- [complete_objective_reason](../complete_objective_reason/README.md)
