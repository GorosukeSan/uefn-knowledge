# focus_interface

> Summary: Keeps an NPC looking at a place or a person. It is deprecated, so new code should use `Focus` on `npc_actions_component`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## What to use instead
Replace `MaintainFocus(place or agent)` with `Focus(place or entity)` on [npc_actions_component](../npc_actions_component/README.md). Neither returns until something stops it, so use `race` to decide how long to look.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

LookAtFor(Npc:agent, Target:entity, Seconds:float)<suspends>:void =
    if (Actions := Npc.GetComponent[npc_actions_component]):
        race:
            Actions.Focus(Target)
            Sleep(Seconds)
```

If you only want to turn and carry on, add `?LockFocus := false` to `Focus`. `MaintainFocus` had no such option.

## Behavior and notes
An NPC from an AI spawner with default settings had no `npc_actions_component`, while `GetFocusInterface[]` did work (v44.00). If you cannot get `npc_actions_component`, check that the NPC's definition has an `npc_behavior` set.

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
focus_interface<public> := interface<epic_internal>:
    @deprecated {Message := "Use `npc_actions_component.Focus` instead."}
    # Look At specified location. Will never complete unless interrupted.
    MaintainFocus<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<suspends>:void

    @deprecated {Message := "Use `npc_actions_component.Focus` instead."}
    # Look At specified Agent. Will never complete unless interrupted.
    MaintainFocus<public>(Agent:agent)<suspends>:void
```

## Functions
| Function | Description |
| --- | --- |
| `GetFocusInterface` (extension) | Gets it from a character |
| `MaintainFocus` | Keeps looking at a place or an agent. Does not return until stopped |

## Related
- [npc_actions_component](../npc_actions_component/README.md)
- [navigatable](../navigatable/README.md)
