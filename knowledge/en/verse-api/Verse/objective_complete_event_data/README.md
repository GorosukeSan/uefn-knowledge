# objective_complete_event_data
> Summary: What `CompleteEvent` on an [objective](../objective/README.md) sends: the completed objective and the reason.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# Call this before the goal completes. Called afterwards, it waits for the next completion
WaitForResult(Goal:objective)<suspends>:logic =
    Data := Goal.CompleteEvent.Await()
    if (succeed_objective_reason[Data.Reason]):
        true
    else:
        false
```

Cast `Reason` to tell success from failure. The event only says it ended, so always consider both cases. When one function is subscribed to several objectives, `Objective` tells you which one ended.

## Declaration
```verse
# Delivered by `objective.CompleteEvent`.
objective_complete_event_data<native><public> := struct<epic_internal>:
    # The objective that completed.
    Objective<native><public>:objective

    # Why it completed.
    Reason<native><public>:complete_objective_reason
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Objective` | `objective` | The completed objective. |
| `Reason` | `complete_objective_reason` | Why it completed. |

## Related
- [objective](../objective/README.md)
- [complete_objective_reason](../complete_objective_reason/README.md)
