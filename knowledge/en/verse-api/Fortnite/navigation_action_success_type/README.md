# navigation_action_success_type

> Summary: navigation_action_success_type
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_success_type<native><public> := enum<open>:
    # The destination has been reached.
    Reached
    # The destination was partially reached (the destination is currently not reachable).
    PartiallyReached
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)
