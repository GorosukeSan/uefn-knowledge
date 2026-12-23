# quest_complete_event_data

> Summary: Delivered by `quest_collection.CompleteEvent`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Quest` | `Quest<native><public>:quest` | The quest that completed. |
| `Reason` | `Reason<native><public>:complete_objective_reason` | Why it completed. |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
