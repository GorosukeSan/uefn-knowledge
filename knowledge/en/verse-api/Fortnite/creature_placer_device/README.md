# creature_placer_device

> Summary: Used to spawn a creature at a specified location.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to spawn a creature at a specified location.
creature_placer_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a creature is spawned.
    # Sends the `agent` creature who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when the creature is eliminated.
    #  * Sends the `agent` that eliminated the creature.
    #  * Sends `false` if the creature was eliminated by something other than an `agent` (e.g. a vehicle).
    EliminatedEvent<public>:listenable(?agent) = external {}

    # Spawns the creature.
    Spawn<public>():void = external {}

    # Despawns the creature.
    Despawn<public>():void = external {}

    # Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is '<suspends>' because it takes time to load the creature before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | Signaled when a creature is spawned. Sends the `agent` creature who was spawned. |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(?agent) = external {}` | Signaled when the creature is eliminated. * Sends the `agent` that eliminated the creature. * Sends `false` if the creature was eliminated by something other th |

## Functions
| Function | Description (digest) |
| --- | --- |
| `Spawn` | Spawns the creature. |
| `Despawn` | Despawns the creature. |
| `SpawnAt` | Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation. Returns the agent spawned or false if the device has reached its maximum spawn count. This function is '<suspends>' because it takes time to load the creature before it can be returned. |
