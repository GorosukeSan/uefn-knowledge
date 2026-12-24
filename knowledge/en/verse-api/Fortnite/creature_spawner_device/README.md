# creature_spawner_device

> Summary: Keeps spawning groups of creatures in waves at a set interval.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when enemies should keep coming, as in a defense game. Choose an enemy device by how the enemy appears and what it is.

| Enemy | Device |
| --- | --- |
| Creatures that keep coming in waves | `creature_spawner_device` |
| One creature at a chosen place | [creature_placer_device](../creature_placer_device/README.md) |
| A bot that shoots from its post | [sentry_device](../sentry_device/README.md) |
| Guards that patrol and can be hired | [guard_spawner_device](../guard_spawner_device/README.md) |
| Animals | [wildlife_spawner_device](../wildlife_spawner_device/README.md) |

Use [creature_manager_device](../creature_manager_device/README.md) to change health and speed.

## How to use it
In this example a trigger starts a raid, which ends after 20 creatures are eliminated. The remaining creatures are cleaned up too.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

creature_raid_device := class(creative_device):

    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    Spawner:creature_spawner_device = creature_spawner_device{}

    @editable
    GoalCount:int = 20

    OnBegin<override>()<suspends>:void =
        Spawner.Disable()
        loop:
            StartTrigger.TriggeredEvent.Await()
            Spawner.Enable()
            WaitForEliminations()
            # Stop it first, then clean up the rest
            Spawner.Disable()
            Spawner.EliminateCreatures()

    WaitForEliminations()<suspends>:void =
        var Count:int = 0
        loop:
            Spawner.EliminatedEvent.Await()
            set Count += 1
            if (Count >= GoalCount):
                break
```

When you place it, turn off *Damage Spawner After Spawn*. It is on by default, so the spawner damages itself with every spawn and may break before the goal is reached. To keep players from breaking it, turn on *Invincible Spawner*.

The order of ending matters. Call `Disable` first so that nothing new appears, then remove the rest with `EliminateCreatures`. The other way round leaves room for the next wave to appear while you are cleaning up.

### Knowing who eliminated it
`EliminatedEvent` sends the attacker in `Source` and the eliminated creature in `Target`. `Source` is empty when something other than an agent did it, such as a fall, so unwrap it with `if (Agent := Result.Source?)` before awarding score.

### Spawning one at a chosen place
`SpawnAt` spawns one creature at the position you pass and returns its `agent`. It is a `<suspends>` function because it waits for the model to load. It returns `false` when the device is at its limit, so do not write the next step as if a creature always appeared.

## Behavior and notes
- Creatures appear once someone is within *Activation Range*, 7 tiles by default.
- Up to 4 are out at once by default (*Number of Creatures*). There is no limit on the total, so new ones keep replacing the eliminated ones.
- A creature disappears when players are more than 9 tiles away (*Despawn Range*). Raise it for a large area.
- Read the limit with `GetSpawnLimit`. No function changes it, so set it on the device.
- `DestroySpawner` destroys the device itself. If you will use it again, stop it with `Disable`.

## Declaration
```verse
# Used to spawn one or more waves of creatures of customizable types at selected time intervals.
creature_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a creature is spawned.
    # Sends the `agent` creature who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the creature before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}

    # Signaled when a creature is eliminated.
    #  `Source` is the `agent` that has eliminated the creature. If the creature was eliminated by a non-agent then `Source` is 'false'.
    #  `Target` is the creature that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Destroys this device.
    DestroySpawner<public>():void = external {}

    # Eliminates all creatures spawned by this device.
    EliminateCreatures<public>():void = external {}

    # Returns the spawn limit of the device.
    GetSpawnLimit<public>()<transacts>:int = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SpawnedEvent` | `listenable(agent)` | Sends the creature that was spawned. |
| `EliminatedEvent` | `listenable(device_ai_interaction_result)` | Arrives when a creature is eliminated. `Source` is the attacker and `Target` is the creature. |

## Functions
| Function | Description |
| --- | --- |
| `SpawnAt` | Spawns one creature at the position and returns it, or `false` at the limit. Without a rotation, it uses the device's. |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `DestroySpawner` | Destroys this device. |
| `EliminateCreatures` | Eliminates all creatures spawned by this device. |
| `GetSpawnLimit` | Returns the spawn limit of the device. |
