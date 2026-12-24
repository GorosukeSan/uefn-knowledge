# fort_leashable

> Summary: Keeps a guard NPC near a place or a person. It is deprecated, so new code should use `Tether` on `guard_actions_component`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## What to use instead
| Old | New |
| --- | --- |
| `SetLeashPosition(position, inner, outer)` | `Tether(position, radius)` |
| `SetLeashAgent(agent, inner, outer)` | `Tether(entity, radius)` |
| `ClearLeash()` | `Untether()` |

This uses [guard_actions_component](../guard_actions_component/README.md) to keep a guard within 10 m of where it appeared.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

stay_near_behavior := class(npc_behavior):
    # How far it may go, in cm
    @editable
    Radius:float = 1000.0

    OnBegin<override>()<suspends>:void =
        if (Npc := GetAgent[], Actions := Npc.GetComponent[guard_actions_component]):
            Actions.Tether(Npc.GetGlobalTransform().Translation, Radius)
            Actions.RoamAround()
```

Set this class on the NPC's character definition. `guard_actions_component` is only for guard NPCs and does nothing on a Custom one.

## Behavior and notes
- Both radii are in cm, from 0 to 20000. The outer one must be at least as large as the inner one.
- `Character.GetFortLeashable[]` can fail. It did for an NPC from an AI spawner with default settings (v44.00).

## Declaration
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
fort_leashable<public> := interface<epic_internal>:
    @deprecated {Message := "Use `guard_actions_component.Tether` instead."}
    # Set custom leash position.
    #  'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
    #  'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
    SetLeashPosition<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, InnerRadius:float, OuterRadius:float):void

    @deprecated {Message := "Use `guard_actions_component.Tether` instead."}
    # Set the agent to be the new center of the leash.
    #  'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
    #  'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
    SetLeashAgent<public>(Agent:agent, InnerRadius:float, OuterRadius:float):void

    @deprecated {Message := "Use `guard_actions_component.Untether` instead."}
    # Removes the current leash.
    ClearLeash<public>():void
```

## Functions
| Function | Description |
| --- | --- |
| `SetLeashPosition` | Ties the NPC to a position |
| `SetLeashAgent` | Ties the NPC to an agent |
| `ClearLeash` | Lets the NPC go |

## Related
- [guard_actions_component](../guard_actions_component/README.md)
