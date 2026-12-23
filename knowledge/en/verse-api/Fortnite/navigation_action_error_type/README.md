# navigation_action_error_type

> Summary: navigation_action_error_type
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_error_type<native><public> := enum<open>:
    # The navigation request is invalid.
    Invalid
    # Navigation has been interrupted before completion.
    Interrupted
    # The navigating agent is blocked.
    Blocked
    # The destination cannot be reached.
    Unreachable
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)
