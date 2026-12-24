# movement_type

> Summary: How fast an NPC should move: walk, run or sprint.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
Pass it as `?MovementType` to `NavigateTo` on [npc_actions_component](../npc_actions_component/README.md) or to a guard's `RoamAround`. This walks on patrol and runs once a target is found.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }

MoveToward(Actions:npc_actions_component, Target:agent, IsChasing:logic)<suspends>:void =
    Pace := if (IsChasing?) then movement_type.Running else movement_type.Walking
    Actions.NavigateTo(MakeNavigationTarget(Target), ?MovementType := Pace)
```

The value changes how the NPC moves. To make the same gait a little faster, change `MovementSpeedMultiplier`.

## Declaration
```verse
movement_type<native><public> := enum<open>:
    (/Fortnite.com/AI/movement_type:)Walking
    (/Fortnite.com/AI/movement_type:)Running
    Sprinting
```

## Values
| Value | Meaning |
| --- | --- |
| `Walking` | Walk |
| `Running` | Run |
| `Sprinting` | Sprint |

## Related
- [npc_actions_component](../npc_actions_component/README.md)
- [guard_actions_component](../guard_actions_component/README.md)
