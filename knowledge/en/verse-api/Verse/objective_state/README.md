# objective_state
> Summary: The stage an [objective](../objective/README.md) is in. Read it from `State`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
It does not tell success from failure; both are `Complete`. To know the result, check the reason when [CompleteEvent](../objective_complete_event_data/README.md) arrives and keep it yourself.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

PrintState(Goal:objective):void =
    case (Goal.State):
        objective_state.Inactive => Print("Not started")
        objective_state.Active => Print("In progress")
        objective_state.Complete => Print("Done")
        _ => {}
```

The enum is `<open>`, so `case` needs a `_` line. Values may be added later.

## Behavior and notes
Calling `Complete` on an objective that never started goes straight to `Complete` without passing `Active`. `OnActivate` is not called in that case, so code that runs at the end must not assume the start code has run.

A `progress_objective` returns from `Complete` to `Active` when `SetProgress` lowers it below the required amount (v44.00).

## Declaration
```verse
# Lifecycle state of an objective.
objective_state<native><public> := enum<open>:
    # The objective is not running and has not completed.
    Inactive
    # The objective is running and has not completed.
    Active
    # The objective has completed.
    Complete
```

## Values
| Value | Description |
| --- | --- |
| `Inactive` | Not started, or stopped. |
| `Active` | Running. |
| `Complete` | Completed. |

## Related
- [objective](../objective/README.md)
- [complete_objective_reason](../complete_objective_reason/README.md)
