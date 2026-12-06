# objective_complete_event_data

> Summary: Delivered by `objective.CompleteEvent`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# Delivered by `objective.CompleteEvent`.
objective_complete_event_data<native><public> := struct<epic_internal>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Objective` | `Objective<native><public>:objective` | The objective that completed. |
| `Reason` | `Reason<native><public>:complete_objective_reason` | Why it completed. |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
