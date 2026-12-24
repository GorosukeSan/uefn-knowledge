# navigation_result

> Summary: How a move with `NavigateTo` on [navigatable](../navigatable/README.md) ended. This type is deprecated.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## What to use instead
`NavigateTo` on `npc_actions_component` returns a `result` that keeps success and failure apart. `GetSuccess[]` tells you whether the NPC arrived; for the reason, look at [navigation_action_error_type](../navigation_action_error_type/README.md).

## Behavior and notes
`Unreachable` and `Blocked` can come straight back when you try again. Put a `Sleep` between attempts in a loop.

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

## Values
| Value | Meaning |
| --- | --- |
| `Reached` | Arrived |
| `PartiallyReached` | Went as far as possible. Only with `?AllowPartialPath := true` |
| `Interrupted` | Stopped on the way |
| `Blocked` | Something was in the way |
| `Unreachable` | There is no path to the destination |

## Related
- [navigation_action_success_type](../navigation_action_success_type/README.md)
- [navigation_action_error_type](../navigation_action_error_type/README.md)
