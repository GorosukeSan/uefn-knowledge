# navigation_result

> Summary: Result of a navigation request
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `navigation_action_success_type` or `navigation_action_error_type` instead."}
# Result of a navigation request
navigation_result<native><public> := enum:
```

- `@deprecated {Message := "Use `navigation_action_success_type` or `navigation_action_error_type` instead."}`: deprecated

## Values
```verse
Reached  # The destination has been reached
PartiallyReached  # The destination has been partially reached (AllowPartialPath was used)
Interrupted  # Navigation has been interrupted before completion
Blocked  # The navigating agent is blocked
Unreachable  # The destination cannot be reached
```

## Notes
- Deprecated: use `navigation_action_success_type` or `navigation_action_error_type`.
