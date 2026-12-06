# npc_spawner_device

> Summary: Used to spawn NPCs made with Character Definition asset.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to spawn NPCs made with Character Definition asset.
npc_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | Signaled when a character is spawned. Sends the `agent` character who was spawned. |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when a character is eliminated. `Source` is the `agent` that eliminated the character. If the character was eliminated by a non-agent then `Source` is |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. Characters will start to spawn. |
| [Disable](Disable.md) | Disables this device. Characters will despawn if *Despawn AIs When Disabled* is set. |
| [Reset](Reset.md) | Resets the spawn count allowing spawning of a new batch of characters. |
| [SetNPCCharacterDefinition](SetNPCCharacterDefinition.md) | Set the NPC character definition to use. Fails if the character type is different from one in the current definition. |
| [Spawn](Spawn.md) | Tries to spawn a character. |
| [DespawnAll](DespawnAll.md) | Despawns all characters. If set, `Instigator` will be considered as the eliminator of those characters. |
| [SpawnAt](SpawnAt.md) | Spawn a NPC at the given position. When Rotation is not provided, it will default to the Device`s rotation. Returns the |
| [GetAgents](GetAgents.md) | Get all agents created by this device. |
