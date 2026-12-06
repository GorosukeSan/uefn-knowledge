# supply_drop_spawner_device

> Summary: Used to spawn and configure an aerial supply drop that can provide players with customized weapons/supplies.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to spawn and configure an aerial supply drop that can provide players with customized weapons/supplies.
supply_drop_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BalloonPoppedEvent` | `BalloonPoppedEvent<public>:listenable(?agent) = external {}` | Signaled when the balloon on the supply crate is popped. Sends the `?agent` that popped the balloon. If no `agent` popped the balloon returns `false`. |
| `OpenedEvent` | `OpenedEvent<public>:listenable(agent) = external {}` | Signaled when the supply crate is opened. Sends the `agent` that opened the crate. |
| `LandingEvent` | `LandingEvent<public>:listenable(tuple()) = external {}` | Signaled when the supply crate lands for the first time. |
| `DestroyCrateEvent` | `DestroyCrateEvent<public>:listenable(?agent) = external {}` | Signaled when the supply crate is destroyed. Sends the destroying `agent`. If no `agent` destroyed the crate then `false` is returned. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Spawn](Spawn.md) | Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team. |
| [DestroyBalloon](DestroyBalloon.md) | Destroys the balloon and causes the supply crate to freefall. |
| [Open](Open.md) | Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action. |
| [Lock](Lock.md) | Locks the supply crate so `agent`s cannot open it. |
| [Unlock](Unlock.md) | Unlocks the supply crate so `agent`s can open it. |
| [DestroySpawnedDrops](DestroySpawnedDrops.md) | Destroys supply drops spawned by this device. |
