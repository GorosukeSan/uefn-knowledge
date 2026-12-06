# firefly_spawner_device

> Summary: Used to spawn fireflies that can be collected by `agent`s.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to spawn fireflies that can be collected by `agent`s.
firefly_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `OnFirefliesCollected` | `OnFirefliesCollected<public>:listenable(agent) = external {}` | Signaled when a firefly is collected. Sends the `agent` collected the firefly. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Respawn](Respawn.md) | Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn. |
| [ResetRespawnCount](ResetRespawnCount.md) | Resets respawn count. |
