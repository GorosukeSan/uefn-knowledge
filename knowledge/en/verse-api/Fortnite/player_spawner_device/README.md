# player_spawner_device

> Summary: Used to spawn an `agent` on an island. Use multiple `player_spawner_device`s to spawn multiple `agent`s.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to spawn an `agent` on an island. Use multiple `player_spawner_device`s to spawn multiple `agent`s.
player_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` is spawned from this device. Sends the `agent` that spawned. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [SpawnPlayer](SpawnPlayer.md) | Spawn `Player` from this device. Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called o |
