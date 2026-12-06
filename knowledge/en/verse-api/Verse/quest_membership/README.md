# quest_membership

> Summary: Record binding a quest to a participant with participation info.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# Record binding a quest to a participant with participation info.
quest_membership<native><public> := class<final><epic_internal>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Quest` | `Quest<native><public>:quest` | The quest this membership belongs to. |
| `Participant` | `Participant<native><public>:quest_participant` | The participant in this membership. |
| `Info` | `Info<native><public>:quest_participant_info` | This membership's live participation info. |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
