# navigation_action_error_type

> Summary: Why an NPC did not reach its destination. You get it when `NavigateTo` on [npc_actions_component](../npc_actions_component/README.md) fails.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
This sends the NPC somewhere else only when there is no path.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

GoToWithFallback(Actions:npc_actions_component, Goal:vector3, Fallback:vector3)<suspends>:void =
    Move := Actions.NavigateTo(MakeNavigationTarget(Goal))
    if (Reason := Move.GetError[]):
        case (Reason):
            navigation_action_error_type.Unreachable =>
                Actions.NavigateTo(MakeNavigationTarget(Fallback))
            _ =>
                Print("Did not arrive")
```

The `_` branch also catches `Interrupted`, which means the NPC moved on to something else. Give it a branch of its own if you want to ignore that case.

## Behavior and notes
More values may be added to this enum, so `case` needs a `_` branch. Without it, an ordinary function like the one above does not compile (V3512).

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

## Values
| Value | Meaning |
| --- | --- |
| `Invalid` | The request itself was not valid |
| `Interrupted` | Stopped on the way |
| `Blocked` | Something was in the way |
| `Unreachable` | There is no path to the destination |

## Related
- [navigation_action_success_type](../navigation_action_success_type/README.md)
- [npc_actions_component](../npc_actions_component/README.md)
