# objective_state

> Summary: Lifecycle state of an objective.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Lifecycle state of an objective.
objective_state<native><public> := enum<open>:
```

## Values
```verse
Inactive  # The objective is not running and has not completed.
Active  # The objective is running and has not completed.
Complete  # The objective has completed.
```
