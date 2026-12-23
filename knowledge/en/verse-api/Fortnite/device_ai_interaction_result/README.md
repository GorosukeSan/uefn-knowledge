# device_ai_interaction_result

> Summary: Payload of `device_event_ai_interaction`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Payload of `device_event_ai_interaction`.
device_ai_interaction_result<native><public> := struct<epic_internal>:
    # Optional agent that triggered the interaction
    Source<native><public>:?agent

    # Optional agent targeted by `Source`.
    Target<native><public>:?agent
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Source` | `Source<native><public>:?agent` | Optional agent that triggered the interaction |
| `Target` | `Target<native><public>:?agent` | Optional agent targeted by `Source`. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
