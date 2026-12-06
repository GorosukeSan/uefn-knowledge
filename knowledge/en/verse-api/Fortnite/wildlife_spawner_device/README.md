# wildlife_spawner_device

> Summary: Used to customize the properties of NPCs spawned by this device. Changing properties will only affect newly spawned wildlife creatures.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to customize the properties of NPCs spawned by this device.
# Changing properties will only affect newly spawned wildlife creatures.
wildlife_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Damage` | `var Damage<public>:?float = external {}` | If a value is given, the `Damage` value of the wildlife creature is overridden. If an override is not specified, the default `Damage` of the wildlife creature i |
| `DamageToPlayer` | `var DamageToPlayer<public>:?float = external {}` | If a value is given, the `Damage` value of the wildlife creature is overridden when damaging players. If an override is not specified, the default `Damage` of t |
| `DamageToEnvironment` | `var DamageToEnvironment<public>:?float = external {}` | If a value is given, the `Damage` value of the wildlife creature is overridden when damaging the environment. If an override is not specified, the default `Dama |
| `SpeedMultiplier` | `var SpeedMultiplier<public>:float = external {}` | If a value is given, the `SpeedMultiplier` value is applied to the default speed of the wildlife creature. If an override is not specified, the wildlife creatur |
| `TamedFollowDistance` | `var TamedFollowDistance<public>:?float = external {}` | Distance in meters from the player who tamed it that the wildlife creature will try to stay within. If a value is given, the `TamedFollowDistance` value of the |
| `WanderRange` | `var WanderRange<public>:?float = external {}` | Distance in meters from its spawn position from which the wildlife creature will peacefully roam. If a value is given, the `WanderRange` value of the wildlife c |
| `Invincible` | `var Invincible<public>:logic = external {}` | Whether the NPC can receive damage. |
| `MaxHealth` | `var MaxHealth<public>:?float = external {}` | If a value is given, the `MaxHealth` value of the wildlife creature is overridden. If an override is not specified, the default Health of the wildlife creature |
| `InitialEnergy` | `var InitialEnergy<public>:int = external {}` | The amount of riding energy the wildlife creature spawns with. This value is clamped between 0 and 100. |
| `MaxEnergy` | `var MaxEnergy<public>:int = external {}` | The maximum riding energy the wildlife creature spawns with. This value is clamped between 0 and 100. |
| `EnergyRestorationAmount` | `var EnergyRestorationAmount<public>:int = external {}` | The amount of riding energy that is restored when the `RestoreEnergy` function is called. This value is clamped between 0 and 100. |
| `EnergyConsumptionAmount` | `var EnergyConsumptionAmount<public>:int = external {}` | The amount of riding energy that is consumed when the `ConsumeEnergy` function is called. This value is clamped between 0 and 100. |
| `CanTame` | `var CanTame<public>:logic = external {}` | If true and the wildlife creature supports being tamed, agents can tame the NPC. |
| `CanRide` | `var CanRide<public>:logic = external {}` | If true, agents can ride the wildlife creature. |
| `PreventDismount` | `var PreventDismount<public>:logic = external {}` | If true, agents cannot manually use the interact action to dismount from the wildlife creature. |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | Signaled when this device spawns wildlife. Sends the `agent` wildlife that was spawned. |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when wildlife is eliminated. `Source` is the `agent` that eliminated the wildlife. If the wildlife was eliminated by a non-agent, or because the oldest |
| `EliminatingEvent` | `EliminatingEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when a wildlife eliminates an agent. `Source` is the wildlife that eliminated the agent. `Target` is the agent that was eliminated. |
| `TamedEvent` | `TamedEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when wildlife is tamed. `Source` is the `agent` that tamed the wildlife. `Target` is the wildlife that was tamed. |
| `UntamedEvent` | `UntamedEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when wildlife is untamed. `Source` is the `agent` that tamed the wildlife. `Target` is the wildlife that was untamed. |
| `ForceSpawnedEvent` | `ForceSpawnedEvent<public>:listenable(agent) = external {}` | Signaled when wildlife is force-spawned and causes the oldest wildlife to be eliminated. Sends the `agent` wildlife that was spawned. |
| `DamagedEvent` | `DamagedEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when wildlife is damaged. `Source` is the `agent` that damaged the wildlife. If the wildlife was damaged by a non-agent then `false` is returned. `Targ |
| `SomethingIsEatenEvent` | `SomethingIsEatenEvent<public>:listenable(agent) = external {}` | Signaled when wildlife eats a pickup such as a Shroom or Meat. Sends the wildlife that ate something. |
| `RiddenEvent` | `RiddenEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when an `agent` rides wildlife. `Source` is the `agent` that started riding the wildlife. `Target` is the wildlife that was ridden. |
| `DismountedEvent` | `DismountedEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when an `agent` dismounts wildlife. `Source` is the `agent` that dismounted the wildlife. `Target` is the wildlife that was dismounted. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the count on the *Total Spawn Count* option. |
| [Spawn](Spawn.md) | Spawns wildlife from this device. If spawn count is exceeded the oldest wildlife will be eliminated. |
| [Despawn](Despawn.md) | Despawns wildlife. `Agent` is marked as the one who eliminated the wildlife. |
| [DestroySpawner](DestroySpawner.md) | Destroys this device, marking `Agent` as the destroyer of the device. |
| [Tame](Tame.md) | Tames wildlife, making them AI partners of `Agent`. |
| [Untame](Untame.md) | Untames any tamed wildlife that belong to `Agent`. |
| [UntameAll](UntameAll.md) | Untames all wildlife. |
| [Ride](Ride.md) | Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife. |
| [Dismount](Dismount.md) | Dismounts `Agent` from wildlife. |
| [DismountAll](DismountAll.md) | Dismounts all `agent`s from wildlife. |
| [RestoreEnergy](RestoreEnergy.md) | Restores energy to wildlife belonging to `Agent` by *Energy Restore Amount*. |
| [RestoreEnergyForAll](RestoreEnergyForAll.md) | Restores energy to wildlife by *Energy Restore Amount*. |
| [ConsumeEnergy](ConsumeEnergy.md) | Consumes energy from wildlife belonging to `Agent` by *Energy Consume Amount*. |
| [ConsumeEnergyForAll](ConsumeEnergyForAll.md) | Consumes energy from wildlife by *Energy Consume Amount*. |
| [GetSpawnLimit](GetSpawnLimit.md) | Returns the spawn limit of the device. |
| [GetAgents](GetAgents.md) | Get all agents created by this device. |
| [SpawnAt](SpawnAt.md) | Spawn a creature at the given position. When Rotation is not provided, it will default to the Device`s rotation. Returns |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Count, limit and settings as placed` → `agents=4 limit=10 canTame=true canRide=false energy=100/100 speed=1.000000 invincible=false`
