# quest_membership

> Summary: Record binding a quest to a participant with participation info.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# Record binding a quest to a participant with participation info.
quest_membership<native><public> := class<final><epic_internal>:
    # The quest this membership belongs to.
    Quest<native><public>:quest

    # The participant in this membership.
    Participant<native><public>:quest_participant

    # This membership's live participation info.
    Info<native><public>:quest_participant_info
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Quest` | `Quest<native><public>:quest` | The quest this membership belongs to. |
| `Participant` | `Participant<native><public>:quest_participant` | The participant in this membership. |
| `Info` | `Info<native><public>:quest_participant_info` | This membership's live participation info. |

## Specification (declarations)
- `SetContribute(false)` and others of `M.Info` can be called through the membership, and are reflected in the editor too.
- Editor record: `Info` on the success side of Join has the same contents as the participation info passed (`ok(c=1o=1r=1)`).

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
