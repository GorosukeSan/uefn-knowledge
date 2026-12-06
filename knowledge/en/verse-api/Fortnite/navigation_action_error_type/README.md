# navigation_action_error_type

> Summary: navigation_action_error_type
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_error_type<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Values
```verse
Invalid  # The navigation request is invalid.
Interrupted  # Navigation has been interrupted before completion.
Blocked  # The navigating agent is blocked.
Unreachable  # The destination cannot be reached.
```
