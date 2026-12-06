# ai_action_error_type

> Summary: Result of a failed AI action
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Result of a failed AI action
ai_action_error_type<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Values
```verse
Failure  # The action has failed during its execution.
Canceled  # The action has been canceled before completion.
Disallowed  # The action was not allowed to start.
```
