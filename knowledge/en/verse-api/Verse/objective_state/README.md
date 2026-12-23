# objective_state

> Summary: Lifecycle state of an objective.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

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

## Specification (declarations)
- Editor record: a new objective is `Inactive`, `Activate` makes it `Active`, `Deactivate` returns it to `Inactive`, and `Complete` makes it `Complete`.
- Editor record: `Complete` while not started goes directly from `Inactive` to `Complete`. `Activate` on an already `Complete` objective is an error and it stays `Complete`.
- Editor record (`progress_objective`): doing `SetProgress` with a value reaching the required amount makes it `Complete` even before Activate, and going back to a value short of it returns it to `Active` (see the `progress_objective.SetProgress` page).

## Example
```verse
using { /Verse.org/Progression }

StateName(S:objective_state)<computes>:string =
    case (S):
        objective_state.Inactive => "inactive"
        objective_state.Active => "active"
        objective_state.Complete => "complete"
        _ => "other"
```
