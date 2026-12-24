# physics_tree_device

> Summary: A tree that can be chopped down. The falling log damages players, vehicles, creatures and structures.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a tree that becomes a bridge or a roadblock, or a trap to drop on enemies. For a rock that rolls down a slope, use [physics_boulder_device](../physics_boulder_device/README.md).

## How to use it
A felled tree splits into a log and a stump, and each is destroyed separately. This example clears the remains 30 seconds after the tree is knocked down and puts the tree back.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

regrowing_tree_device := class(creative_device):

    @editable
    Tree:physics_tree_device = physics_tree_device{}

    @editable
    RegrowSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        loop:
            Tree.TreeKnockedDownEvent.Await()
            Sleep(RegrowSeconds)
            Tree.DestroyLog()
            Tree.DestroyStump()
            Tree.SpawnObject()
```

Destroying the log does not destroy the stump. Clear both before calling `SpawnObject`.

You can also fell it on cue instead of letting players chop it. `ReleaseLog` releases the log from a standing tree.

## Declaration
```verse
# Physics tree that can be chopped down, and damage players, vehicles, creatures, and structures.
physics_tree_device<public> := class<concrete><final>(physics_object_base_device):
    # Signaled when a tree is spawned.
    TreeSpawnedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the log created by a tree is destroyed.
    LogDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the stump created by a tree is destroyed.
    StumpDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when a tree has taken enough damage to be knocked down.
    TreeKnockedDownEvent<public>:listenable(tuple()) = external {}

    # Releases the log from the tree, if there is one.
    ReleaseLog<public>():void = external {}

    # Destroys the current log.
    DestroyLog<public>():void = external {}

    # Destroys the current stump.
    DestroyStump<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TreeSpawnedEvent` | `listenable(tuple())` | Arrives when a tree is spawned. |
| `LogDestroyedEvent` | `listenable(tuple())` | Arrives when the log is destroyed. |
| `StumpDestroyedEvent` | `listenable(tuple())` | Arrives when the stump is destroyed. |
| `TreeKnockedDownEvent` | `listenable(tuple())` | Arrives when the tree has taken enough damage to fall. |

## Functions
| Function | Description |
| --- | --- |
| `ReleaseLog` | Releases the log from the tree, if there is one. |
| `DestroyLog` | Destroys the current log. |
| `DestroyStump` | Destroys the current stump. |
