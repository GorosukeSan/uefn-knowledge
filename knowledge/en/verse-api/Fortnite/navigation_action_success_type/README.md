# navigation_action_success_type

> Summary: Tells whether a successful move took the NPC all the way or only as far as it could go.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
It matters when you pass `?AllowPartialPath := true` to `NavigateTo` on [npc_actions_component](../npc_actions_component/README.md). Without it, success simply means `Reached`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# true only when the NPC really arrived
ReachesGoal(Actions:npc_actions_component, Goal:vector3)<suspends>:logic =
    Move := Actions.NavigateTo(MakeNavigationTarget(Goal), ?AllowPartialPath := true)
    if (Move.GetSuccess[] = navigation_action_success_type.Reached):
        true
    else:
        false
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_success_type<native><public> := enum<open>:
    # The destination has been reached.
    Reached
    # The destination was partially reached (the destination is currently not reachable).
    PartiallyReached
```

## Values
| Value | Meaning |
| --- | --- |
| `Reached` | Reached the destination |
| `PartiallyReached` | Could not get there and stopped nearby |

## Related
- [navigation_action_error_type](../navigation_action_error_type/README.md)
- [npc_actions_component](../npc_actions_component/README.md)
