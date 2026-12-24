# navigatable

> Summary: Makes an NPC walk, wait or change speed. It is deprecated, so new code should use `npc_actions_component`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## What to use instead
Move to [npc_actions_component](../npc_actions_component/README.md).

| Old | New |
| --- | --- |
| `Character.GetNavigatable[]` | `Agent.GetComponent[npc_actions_component]` |
| `NavigateTo(target)` | `NavigateTo(target)`, which now returns a `result` |
| `Wait(?Duration := 3.0)` | `Idle(?Duration := 3.0)` |
| `StopNavigation()` | `StopNavigation()` |
| `SetMovementSpeedMultiplier(1.5)` | `set Actions.MovementSpeedMultiplier = 1.5` |
| `GetCurrentDestination[]` | `GetCurrentDestination[]`, which now returns the `/Verse.org` `vector3` |

This runs an NPC to a destination and has it wait there for two seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

RunTo(Npc:agent, Goal:vector3)<suspends>:void =
    if (Actions := Npc.GetComponent[npc_actions_component]):
        Move := Actions.NavigateTo(MakeNavigationTarget(Goal), ?MovementType := movement_type.Running)
        if (Move.GetSuccess[]):
            Actions.Idle(?Duration := 2.0)
```

## Behavior and notes
- NPCs from an AI spawner with default settings had no `npc_actions_component`, while `GetNavigatable[]` did work (v44.00). You cannot get `npc_actions_component` unless the NPC's definition has an `npc_behavior`, so set one first; an empty behavior is enough.
- `?ReachRadius` is not an exact distance. A move with `50.0` returned `Reached` 75 cm from the target (v44.00).
- The multiplier for `SetMovementSpeedMultiplier` stays between 0.5 and 2.
- `NavigateTo` does not return until the NPC arrives or gives up. The result is a [navigation_result](../navigation_result/README.md).

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
navigatable<public> := interface<epic_internal>:
    @deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}
    # Return the current destination of the character
    GetCurrentDestination<public>()<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

    @deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}
    # Navigate toward the specified target
    NavigateTo<public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:navigation_result

    @deprecated {Message := "Use `npc_actions_component.StopNavigation` instead."}
    # Stop navigation
    StopNavigation<public>():void

    @deprecated {Message := "Use `npc_actions_component.Idle` instead."}
    # Wait for a specific duration
    Wait<public>(?Duration:float = external {})<suspends>:void

    @deprecated {Message := "Use `npc_actions_component.MovementSpeedMultiplier` instead."}
    # Apply a multiplier on the movement speed (Multiplier is clamped between 0.5 and 2)
    SetMovementSpeedMultiplier<public>(Multiplier:float):void
```

## Functions
| Function | Description |
| --- | --- |
| `GetNavigatable` (extension) | Gets it from a character |
| `NavigateTo` | Walks to a target. Takes `?MovementType`, `?ReachRadius` and `?AllowPartialPath` |
| `Wait` | Waits in place for some seconds |
| `StopNavigation` | Stops moving |
| `GetCurrentDestination` | Returns the current destination. Fails if there is none |
| `SetMovementSpeedMultiplier` | Sets the speed multiplier |

## Related
- [npc_actions_component](../npc_actions_component/README.md)
- [npc_behavior](../npc_behavior/README.md)
