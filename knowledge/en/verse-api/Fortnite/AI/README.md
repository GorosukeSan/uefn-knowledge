# AI (module)

> Summary: The module for controlling NPCs: behavior classes, moving and attacking, what an NPC has noticed, and Sidekicks.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## Find what you need
| What you want | Type |
| --- | --- |
| Write an NPC's behavior yourself | [npc_behavior](../npc_behavior/README.md) |
| Walk, turn or wait | [npc_actions_component](../npc_actions_component/README.md) |
| Have a guard attack or patrol | [guard_actions_component](../guard_actions_component/README.md) |
| See who an NPC has noticed | [npc_awareness_component](../npc_awareness_component/README.md) |
| Check how alert a guard is | [guard_awareness_component](../guard_awareness_component/README.md) |
| Change a Sidekick's mood or reactions | [sidekick_component](../sidekick_component/README.md) |

## How to use it
`MakeNavigationTarget` turns a position or an agent into a destination for an NPC. With an agent, the NPC heads for where they are.

This reaches an NPC's behavior class from outside and tells it whom to follow.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

follower_behavior := class(npc_behavior):
    var Leader:?agent = false

    OnBegin<override>()<suspends>:void =
        if (Actions := GetAgent[].GetComponent[npc_actions_component]):
            loop:
                if (Target := Leader?):
                    Actions.NavigateTo(MakeNavigationTarget(Target), ?ReachRadius := 200.0)
                Sleep(0.5)

# Tells the NPC whom to follow
SetLeader(Npc:agent, Leader:agent):void =
    if (Behavior := follower_behavior[Npc.GetNPCBehavior[]]):
        set Behavior.Leader = option{Leader}
```

Cast what `GetNPCBehavior[]` returns to your own class. It fails for players and for NPCs without a behavior class. It can also fail right after an NPC spawns, so wait a moment and try again.

## Functions
| Function | Description |
| --- | --- |
| `MakeNavigationTarget` | Makes a destination from a position (either `vector3` type) or an `agent` |
| `GetNPCBehavior` (extension) | Returns the behavior class set on an NPC |
| `GetNavigatable` (extension) | Deprecated. Use `npc_actions_component` |
| `GetFocusInterface` (extension) | Deprecated. Use `npc_actions_component` |
| `GetFortLeashable` (extension) | Deprecated. Use `guard_actions_component` |

## Related
- [npc_spawner_device](../npc_spawner_device/README.md)
- [Chase the nearest player](../../../uefn/06_Samples/ChasePlayer.md)
