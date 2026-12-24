# npc_actions_component
> Summary: Makes an NPC walk, turn and stop. It works for custom, guard and wildlife NPCs alike.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
Get it inside the behavior class of the NPC. This lookout walks between two places.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

lookout_behavior := class(npc_behavior):
    @editable
    PointA:vector3 = vector3{}

    @editable
    PointB:vector3 = vector3{}

    OnBegin<override>()<suspends>:void =
        if (Npc := GetAgent[], Actions := Npc.GetComponent[npc_actions_component]):
            loop:
                WalkTo(Actions, PointA)
                WalkTo(Actions, PointB)

    WalkTo(Actions:npc_actions_component, Goal:vector3)<suspends>:void =
        Target := MakeNavigationTarget(Goal)
        Walk := Actions.NavigateTo(Target, ?ReachRadius := 100.0)
        if (Walk.GetSuccess[]):
            # Watch for three seconds after arriving
            Actions.Idle(?Duration := 3.0)
        else:
            Sleep(1.0)
```

`NavigateTo` waits until the NPC arrives or gives up. Always pause before trying again after a failure; otherwise the NPC keeps attempting an unreachable place without a break.

## Behavior and notes
### Destinations and results
Make a destination from a position or an `agent` with `MakeNavigationTarget`. `?ReachRadius` is the distance that counts as arrived, and `?MovementType` takes values such as `movement_type.Running`.

The return value is a `result`. Success means either arrived or partially arrived; the latter happens with `?AllowPartialPath := true`. Failures include `Interrupted`, `Blocked` and `Unreachable` (no path).

### Focus does not finish
Without arguments `Focus` keeps looking at the target and never returns. Add `?LockFocus := false` to continue once the NPC faces it. For "look at it for three seconds", put it next to a `Sleep` in a `race`.

### Speed
`MovementSpeedMultiplier` changes the speed. It is limited to between 0.5 and 2; set slower or faster enemies in the NPC definition.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite NPC AI actions management
npc_actions_component<native><public> := class<final_super><epic_internal>(component):
    # Return the current destination of the character.
    GetCurrentDestination<native><public>()<transacts><decides>:(/Verse.org/SpatialMath:)vector3

    # Navigate toward the specified navigation target.
    NavigateTo<native><public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:result(navigation_action_success_type, navigation_action_error_type)

    var<private> DefaultMovementType<native><protected>:movement_type = external {}

    # Multiplier on the movement speed (value is clamped between 0.5 and 2).
    var MovementSpeedMultiplier<public>:float = external {}

    # Stop navigation.
    StopNavigation<native><public>():void

    # Stay idle for a specific duration.
    Idle<native><public>(?Duration:float = external {})<suspends>:void

    # Look at the specified location. If LockFocus is false, the action stops once the NPC is facing the position.
    Focus<native><public>(Location:(/Verse.org/SpatialMath:)vector3, ?LockFocus:logic = external {})<suspends>:void

    # Look at the specified Entity. If LockFocus is false, the action stops once the NPC is facing the entity.
    Focus<native><public>(Target:entity, ?LockFocus:logic = external {})<suspends>:void
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MovementSpeedMultiplier` | `float` | Speed multiplier, 0.5 to 2. |
| `DefaultMovementType` | `movement_type` | How it moves when you do not specify it. Readable only from derived classes. |

## Functions
| Function | Description |
| --- | --- |
| `NavigateTo` | Walks to a destination and returns the result. |
| `StopNavigation` | Stops moving. |
| `GetCurrentDestination` | Returns the current destination. Fails if there is none. |
| `Focus` | Turns toward a position or entity. |
| `Idle` | Stands still for the given seconds. |

## Related
- [NPC spawners and control](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
- [guard_actions_component (guards only)](../guard_actions_component/README.md)
