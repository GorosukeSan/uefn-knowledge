# navigation_result

> Summary: Result of a navigation request
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `navigation_action_success_type` or `navigation_action_error_type` instead."}
# Result of a navigation request
navigation_result<native><public> := enum:
    # The destination has been reached
    Reached
    # The destination has been partially reached (AllowPartialPath was used)
    PartiallyReached
    # Navigation has been interrupted before completion
    Interrupted
    # The navigating agent is blocked
    Blocked
    # The destination cannot be reached
    Unreachable
```

- `@deprecated {Message := "Use `navigation_action_success_type` or `navigation_action_error_type` instead."}`: deprecated

## Notes
- Deprecated: use `navigation_action_success_type` or `navigation_action_error_type`.
