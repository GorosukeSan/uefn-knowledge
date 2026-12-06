# device_ai_interaction_result

> Summary: Payload of `device_event_ai_interaction`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Payload of `device_event_ai_interaction`.
device_ai_interaction_result<native><public> := struct<epic_internal>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Source` | `Source<native><public>:?agent` | Optional agent that triggered the interaction |
| `Target` | `Target<native><public>:?agent` | Optional agent targeted by `Source`. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
