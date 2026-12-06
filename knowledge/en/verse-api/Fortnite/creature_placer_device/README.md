# creature_placer_device

> Summary: Used to spawn a creature at a specified location.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to spawn a creature at a specified location.
creature_placer_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | Signaled when a creature is spawned. Sends the `agent` creature who was spawned. |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(?agent) = external {}` | Signaled when the creature is eliminated. * Sends the `agent` that eliminated the creature. * Sends `false` if the creature was eliminated by something other th |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Spawn](Spawn.md) | Spawns the creature. |
| [Despawn](Despawn.md) | Despawns the creature. |
| [SpawnAt](SpawnAt.md) | Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation. Returns |
