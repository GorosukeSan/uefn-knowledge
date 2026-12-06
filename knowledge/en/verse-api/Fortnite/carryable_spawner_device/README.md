# carryable_spawner_device

> Summary: Used to spawn a carryable object into the experience.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to spawn a carryable object into the experience.
carryable_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SpawnEvent` | `SpawnEvent<public>:listenable(tuple()) = external {}` | Signaled when the carryable spawns, either by the `Spawn` function, or by timer. |
| `ExplodeEvent` | `ExplodeEvent<public>:listenable(tuple(?agent, []agent)) = external {}` | Signaled when the carryable explodes. Returns the instigating `agent`, if one exists. * The `agent` provided to the *Explode* function, or the agent who dealt l |
| `PickUpEvent` | `PickUpEvent<public>:listenable(agent) = external {}` | Signaled when `agent` picks up the carryable. |
| `DropEvent` | `DropEvent<public>:listenable(agent) = external {}` | Signaled when `agent` drops the carryable. Includes manual drop as well as force drop, which can occur on entering a state that doesn't support carrying, such a |
| `ThrowEvent` | `ThrowEvent<public>:listenable(agent) = external {}` | Signaled when `agent` throws the carryable. |
| `ReleaseEvent` | `ReleaseEvent<public>:listenable(agent) = external {}` | Signaled when `agent` stops carrying the carryable. This includes dropping, throwing, despawning, or force pickup by another player. |
| `AgentCollideEvent` | `AgentCollideEvent<public>:listenable(carryable_spawner_agent_impact_result) = external {}` | Signaled when the carryable collides with an agent. Damage applied is based off the collision velocity, as well as the device's *Impact Damage* settings. This e |
| `CarryingAgent` | `var<private> CarryingAgent<public>:?agent = external {}` | The `agent` carrying the carryable, if one exists. |
| `CarryableObjectTransform` | `var<private> CarryableObjectTransform<public>:?(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}` | The carryable transform, if the carryable exists in-world. |
| `InitialSpawnVelocity` | `var InitialSpawnVelocity<public>:float = external {}` | Maps to the device option for *Initial Spawn Velocity*. The velocity (in meters per second) applied to the carryable when it first spawns. |
| `InitialSpawnAngle` | `var InitialSpawnAngle<public>:float = external {}` | Maps to the device option for *Initial Spawn Angle*. The angle (in degrees) of the cone from which the carryable will be randomly tossed when it first spawns. |
| `CanTakeDamage` | `var CanTakeDamage<public>:logic = external {}` | Maps to the device option for *Takes Damage*. Whether or not the carryable takes damage / can be destroyed. |
| `StartingHealth` | `var StartingHealth<public>:float = external {}` | Maps to the device option for *Starting Health*. Describes how much health the carryable spawns with. |
| `ImpactDamage` | `var ImpactDamage<public>:float = external {}` | Maps to the device option for *Impact Character Damage*. Describes how much damage is done to characters hit by the carryable. This value is scaled by the impac |
| `ImpactEnvironmentalDamage` | `var ImpactEnvironmentalDamage<public>:float = external {}` | Maps to the device option for *Impact Environmental Damage*. Describes how much damage is done to world objects hit by the carryable. This value is scaled by th |
| `ExplosionDamage` | `var ExplosionDamage<public>:float = external {}` | Maps to the device option for *Explosion Character Damage*. Describes how much damage is done to characters caught in the carryable explosion. |
| `ExplosionEnvironmentalDamage` | `var ExplosionEnvironmentalDamage<public>:float = external {}` | Maps to the device option for *Explosion Environmental Damage*. Describes how much damage is done to world objects caught in the carryable explosion. |
| `ExplosionRadius` | `var ExplosionRadius<public>:float = external {}` | Maps to the device option for *Explosion Radius*. Describes the radius (in meters) of the carryable explosion. |
| `ExplosionImpulse` | `var ExplosionImpulse<public>:float = external {}` | Maps to the device option for *Explosion Impulse*. Describes the strength of the knockback impulse applied by the carryable explosion. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Spawn](Spawn.md) | Spawn the carryable from the device if it doesn't currently exist. |
| [Despawn](Despawn.md) | Despawn the carryable, if it exists. |
| [IsSpawned](IsSpawned.md) | Fails if the carryable does not exist in-world. |
| [Explode](Explode.md) | Explode the carryable, if it exists. |
| [ForcePlayerToCarry](ForcePlayerToCarry.md) | Forces the carryable to be carried by the provided `player`, teleporting it into their hands. If not in a viable state t |
| [SetCarryableMesh](SetCarryableMesh.md) | Set the mesh of the carryable. This will update immediately if already spawned, and also apply to any carryable spawned |
| [SetCarryableMaterial](SetCarryableMaterial.md) | Set the material of the carryable. Index describes which material index on the mesh the material will apply to. This wil |
| [Enable](Enable.md) | Enables this device, allowing it to listen for inputs and send events. |
| [Disable](Disable.md) | Disables this device, preventing it from listening for inputs and sending events. When disabled, the carryable is unspaw |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it is disabled. |
