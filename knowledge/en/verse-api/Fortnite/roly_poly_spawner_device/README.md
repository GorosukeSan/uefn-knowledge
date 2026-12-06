# roly_poly_spawner_device

> Summary: Device for spawning a Roly Poly
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Device for spawning a Roly Poly
roly_poly_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AutomaticRespawn` | `var AutomaticRespawn<public>:logic = external {}` | If true, when a Roly Poly flees while the spawner is enabled, a new one will spawn after RespawnDelay. |
| `RespawnDelay` | `var RespawnDelay<public>:float = external {}` | Seconds to wait before respawning after a flee when AutomaticRespawn is true. |
| `SpawnOnEnabled` | `var SpawnOnEnabled<public>:spawn_on_enable_behavior = external {}` | If not Never, enabling the spawner immediately spawns a Roly Poly, IfNone will only spawn there is no active Roly Poly. |
| `DismissOnDisabled` | `var DismissOnDisabled<public>:logic = external {}` | If true, disabling the spawner immediately dismisses the active roly poly. |
| `Invulnerable` | `var Invulnerable<public>:logic = external {}` | Determines if Roly Poly will take damage when hit. |
| `MaxHealth` | `var MaxHealth<public>:float = external {}` | Determines how much damage the Roly Poly will take before fleeing. |
| `UnlimitedEnergy` | `var UnlimitedEnergy<public>:logic = external {}` | Determines if the Roly Poly will get tired and leave after rolling around. |
| `StartingEnergy` | `var StartingEnergy<public>:float = external {}` | Determines the amount of energy the Roly Poly will spawn with. |
| `CanBeFrightened` | `var CanBeFrightened<public>:logic = external {}` | Determines if the Roly Poly will curl up and hide when attacked. |
| `StartFrightened` | `var StartFrightened<public>:logic = external {}` | Determines if the Roly Poly will spawn in curled up. |
| `SelfSootheEnabled` | `var SelfSootheEnabled<public>:logic = external {}` | Determines if frightened Roly Poly will open up on its own. |
| `SelfSootheTime` | `var SelfSootheTime<public>:float = external {}` | Determines the time in seconds that the Roly Poly will stay curled up and hide before opening up on its own. |
| `SootheTime` | `var SootheTime<public>:float = external {}` | Determines the time in seconds that the player needs to soothe the Roly Poly before it opens up. |
| `BuckPlayerWhenDamaged` | `var BuckPlayerWhenDamaged<public>:logic = external {}` | Determines if the Roly Poly will remove the player when it takes damage. |
| `SpawnEvent` | `SpawnEvent<public>:listenable(tuple()) = external {}` | Signaled when a Roly Poly is spawned or respawned by this device. |
| `FleeEvent` | `FleeEvent<public>:listenable(tuple()) = external {}` | Signaled when a spawned Roly Poly flees. |
| `RideEvent` | `RideEvent<public>:listenable(agent) = external {}` | Signaled when an 'agent' enters a spawned Roly Poly. Sends the 'agent' that entered the Roly Poly. |
| `DismountEvent` | `DismountEvent<public>:listenable(agent) = external {}` | Signaled when an 'agent' exits a spawned Roly Poly. Sends the 'agent' that exited the Roly Poly. |
| `FrightenEvent` | `FrightenEvent<public>:listenable(?agent) = external {}` | Signaled when an 'agent' causes the spawned Roly Poly to curl up and hide. |
| `SootheEvent` | `SootheEvent<public>:listenable(?agent) = external {}` | Signaled when an 'agent' causes the spawned Roly Poly to open up after being scared. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable the spawner. While enabled, the spawner maintains at most one active Roly Poly. |
| [Disable](Disable.md) | Disable the spawner: dismiss the active Roly Poly (if 'DismissOnDisabled' is true) and prevent any further spawns. Any p |
| [IsEnabled](IsEnabled.md) | Succeeds if the Spawner is enabled, fails if it's disabled. |
| [Spawn](Spawn.md) | Spawn a Roly Poly now. If one is active, dismiss it first, then spawn. If the spawner is disabled, this call does nothin |
| [Dismiss](Dismiss.md) | Dismiss the active Roly Poly if present. If 'AutomaticRespawn' is true, a respawn timer for 'RespawnDelay' seconds will |
| [Ride](Ride.md) | Attempt to set 'agent' as the spawned Roly Poly's rider. |
| [GetActiveRolyPoly](GetActiveRolyPoly.md) |  |
