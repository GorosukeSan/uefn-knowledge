# npc_spawner_device

> Summary: Spawns NPCs. A character definition asset decides which NPC appears; from Verse you control when, where, and the cleanup.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for ambushes, waves of enemies, or a guide who appears as the game progresses. Making the NPC walk or talk is done on the NPC side, not by this device ([controlling NPCs](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)).

## How to use it
In this ambush, enemies appear at markers when someone steps on a trigger, and a door opens once all are defeated.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Spawns enemies at markers when stepped on, and removes the barrier once all are defeated
ambush_device := class(creative_device):
    @editable
    AmbushTrigger:trigger_device = trigger_device{}

    # Set its maximum count to at least the number of markers
    @editable
    Spawner:npc_spawner_device = npc_spawner_device{}

    @editable
    Markers:[]creative_prop = array{}

    @editable
    DoorBarrier:barrier_device = barrier_device{}

    var DefeatedCount:int = 0

    OnBegin<override>()<suspends>:void =
        Spawner.EliminatedEvent.Subscribe(OnEliminated)
        AmbushTrigger.TriggeredEvent.Await()

        var SpawnedCount:int = 0
        for (Marker : Markers):
            MaybeEnemy := Spawner.SpawnAt(Marker.GetGlobalTransform().Translation)
            if (MaybeEnemy?):
                set SpawnedCount += 1

        # Waits until as many as were spawned are defeated
        loop:
            if (DefeatedCount >= SpawnedCount):
                break
            Sleep(0.5)
        DoorBarrier.Disable()

    OnEliminated(Result:device_ai_interaction_result):void =
        set DefeatedCount += 1
```

When code decides the timing, turn off the automatic spawning options on the device. Otherwise the enemies are there before anyone steps on the trigger.

`SpawnAt` waits for loading and returns the NPC as `?agent`. It returns `false` if none could be spawned, so only the successful ones are counted. Waiting for the number of markers would keep the door shut if even one failed to appear.

## Behavior and notes
### When nothing appears
Check the limits first. `SpawnAt` returns `false` once the maximum is reached. The default on v44.00 was one NPC at a time, and `SpawnAt` returned `false` while that one was alive. Raise it on the device before spawning a group.

`Spawn` does nothing while the device is disabled, so call `Enable` first. When the total spawn count has reached its limit, `Reset` starts the count again so more can appear.

### Spawn and SpawnAt
`Spawn` creates one NPC at the device and continues without waiting; receive the NPC through `SpawnedEvent`. Use `SpawnAt` to choose the place or to use the NPC right away. Pass the direction as `?Rotation := option{...}`; without it, the NPC takes the device's rotation.

### Just after spawning
Right after `SpawnAt` returns, the character and other parts may not be available yet. Do not give up after one try; retry a few times, 0.1 seconds apart.

### Rewarding whoever defeated it
`Source` of `EliminatedEvent` is the one who defeated the NPC. It is empty for causes such as falling, so give the reward only when it has a value.

### Cleaning up
`DespawnAll(false)` removes every NPC this device spawned. Passing `option{Agent}` credits that agent with the eliminations.

## Declaration
```verse
# Used to spawn NPCs made with Character Definition asset.
npc_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a character is spawned.
    # Sends the `agent` character who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when a character is eliminated.
    # `Source` is the `agent` that eliminated the character. If the character was eliminated by a non-agent then `Source` is 'false'.
    # `Target` is the character that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device. Characters will start to spawn.
    Enable<public>():void = external {}

    # Disables this device. Characters will despawn if *Despawn AIs When Disabled* is set.
    Disable<public>():void = external {}

    # Resets the spawn count allowing spawning of a new batch of characters.
    (/Fortnite.com/Devices/npc_spawner_device:)Reset<public>():void = external {}

    # Set the NPC character definition to use. Fails if the character type is different from one in the current definition.
    SetNPCCharacterDefinition<public>(CharacterDefinition:npc_character_definition)<transacts><decides>:void = external {}

    # Tries to spawn a character.
    Spawn<public>():void = external {}

    # Despawns all characters. If set, `Instigator` will be considered as the eliminator of those characters.
    DespawnAll<public>(Instigator:?agent):void = external {}

    # Spawn a NPC at the given position. When Rotation is not provided, it will default to the Device`s rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the NPC before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}

    # Get all agents created by this device.
    GetAgents<public>()<transacts>:[]agent = external {}
```

## Fields
| Field | Description |
| --- | --- |
| `SpawnedEvent` | Signaled when an NPC is spawned. |
| `EliminatedEvent` | Signaled when an NPC is defeated. `Source` is the attacker and `Target` the NPC. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. NPCs start to appear if automatic spawning is on. |
| `Disable` | Disables the device. A device setting decides whether existing NPCs disappear. |
| `Reset` | Restarts the spawn count so more NPCs can be spawned. |
| `SetNPCCharacterDefinition` | Changes the NPC definition. Fails if its type differs from the current one. |
| `Spawn` | Spawns one NPC at the device. |
| `DespawnAll` | Removes every NPC it spawned. |
| `SpawnAt` | Spawns one NPC at a position (cm) and returns it. |
| `GetAgents` | Returns the spawned NPCs that currently exist. |

## Related
- [Wave sample](../../../uefn/06_Samples/WaveSpawner.md)
- [NPC spawners and controlling NPCs](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
