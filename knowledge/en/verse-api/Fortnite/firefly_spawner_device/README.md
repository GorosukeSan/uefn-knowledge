# firefly_spawner_device

> Summary: Used to spawn fireflies that can be collected by `agent`s.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to spawn fireflies that can be collected by `agent`s.
firefly_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a firefly is collected.
    # Sends the `agent` collected the firefly.
    OnFirefliesCollected<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn.
    (/Fortnite.com/Devices/firefly_spawner_device:)Respawn<public>():void = external {}

    # Resets respawn count.
    ResetRespawnCount<public>():void = external {}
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

## Behavior in the editor
<!-- CHK:BEGIN -->
