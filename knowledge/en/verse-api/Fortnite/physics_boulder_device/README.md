# physics_boulder_device

> Summary: A boulder on a base that can be sent rolling. It damages players, vehicles, creatures and structures.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Put it at the top of a slope for a boulder that chases players or crushes an enemy base. For something players chop down to block a path, use [physics_tree_device](../physics_tree_device/README.md).

## How to use it
A boulder has two stages, balanced on its base and rolling, each with its own functions and events. This example drops the boulder with a trigger and prepares the next one once it is destroyed or 20 seconds have passed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boulder_trap_device := class(creative_device):

    @editable
    TrapTrigger:trigger_device = trigger_device{}

    @editable
    Boulder:physics_boulder_device = physics_boulder_device{}

    # Clear the boulder if it is not destroyed by then
    @editable
    MaxRollSeconds:float = 20.0

    @editable
    ReloadSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            TrapTrigger.TriggeredEvent.Await()
            Boulder.ReleaseRollingBoulder()
            race:
                Boulder.RollingBoulderDestroyedEvent.Await()
                Sleep(MaxRollSeconds)
            # Remove a boulder that stopped in one piece
            Boulder.DestroyRollingBoulder()
            Sleep(ReloadSeconds)
            # Put the next boulder on the base
            Boulder.SpawnObject()
```

If the code only waited for the destruction, the next boulder would never come when this one stops in one piece, or when players had already destroyed it on its base. The `race` limits the wait, and `DestroyRollingBoulder` removes what is left.

`SpawnObject` comes from the parent, [prop_spawner_base_device](../prop_spawner_base_device/README.md).

`DestroyBase` destroys the base, and `BaseDestroyedEvent` tells you that it is gone. To send the boulder rolling as well, call `ReleaseRollingBoulder` before you destroy the base.

## Behavior and notes
- `ReleaseRollingBoulder` works only when a boulder is on the base.
- By default it also respawns by itself after 15 minutes (*Timed Respawn*), as long as the base is still there.

## Declaration
```verse
# Physics boulder that can be dislodged and damage `agent`s, vehicles, creatures, and structures.
physics_boulder_device<public> := class<concrete><final>(physics_object_base_device):
    # Signaled when the balanced boulder is spawned on the base.
    BalancedBoulderSpawnedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the balanced boulder is destroyed.
    BalancedBoulderDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the base of the boulder is destroyed.
    BaseDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the rolling boulder is destroyed.
    RollingBoulderDestroyedEvent<public>:listenable(tuple()) = external {}

    # Destroys the boulder's base.
    DestroyBase<public>():void = external {}

    # Releases the boulder sitting on the base, if there is one.
    ReleaseRollingBoulder<public>():void = external {}

    # Destroys the current rolling boulder.
    DestroyRollingBoulder<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BalancedBoulderSpawnedEvent` | `listenable(tuple())` | Arrives when a boulder appears on the base. |
| `BalancedBoulderDestroyedEvent` | `listenable(tuple())` | Arrives when the boulder on the base is destroyed. |
| `BaseDestroyedEvent` | `listenable(tuple())` | Arrives when the base is destroyed. |
| `RollingBoulderDestroyedEvent` | `listenable(tuple())` | Arrives when the rolling boulder is destroyed. |

## Functions
| Function | Description |
| --- | --- |
| `DestroyBase` | Destroys the base. |
| `ReleaseRollingBoulder` | Releases the boulder on the base, if there is one. |
| `DestroyRollingBoulder` | Destroys the current rolling boulder. |
