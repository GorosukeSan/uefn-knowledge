# ai_action_error_type

> Summary: Result of a failed AI action
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Result of a failed AI action
ai_action_error_type<native><public> := enum<open>:
    # The action has failed during its execution.
    Failure
    # The action has been canceled before completion.
    Canceled
    # The action was not allowed to start.
    Disallowed
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)
