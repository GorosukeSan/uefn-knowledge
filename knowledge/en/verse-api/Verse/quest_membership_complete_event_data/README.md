# quest_membership_complete_event_data

> Summary: Delivered by `quest_participant.CompleteEvent`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Membership` | `Membership<native><public>:quest_membership` | This participant's membership in the quest that completed. |
| `Reason` | `Reason<native><public>:complete_objective_reason` | Why the quest completed. |

## Specification (declarations)
- Digest: the membership of this participant in the completed quest goes into `Membership`. With multiple participants, it arrives once per participant (in the editor: `P.OnComplete` twice).

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
