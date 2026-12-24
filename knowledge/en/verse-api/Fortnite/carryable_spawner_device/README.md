# carryable_spawner_device

> Summary: Spawns one object that players can carry. Picking up, dropping, throwing, hitting someone and exploding each have their own event.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when "who is holding it" is the rule: parcels to deliver, balls to throw at people, a bomb nobody wants to hold. For an item that scores when it is taken and delivered, such as a flag, use [capture_item_spawner_device](../capture_item_spawner_device/README.md).

## How to use it
In this game of hot potato, the bomb goes off 20 seconds after it starts and whoever held it last loses points.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hot_potato_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Bomb:carryable_spawner_device = carryable_spawner_device{}

    # Set this to a negative score
    @editable
    PenaltyScore:score_manager_device = score_manager_device{}

    @editable
    FuseSeconds:float = 20.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Bomb.ExplodeEvent.Subscribe(OnExploded)}
        loop:
            Agent := StartButton.InteractedWithEvent.Await()
            if (Starter := player[Agent]):
                Bomb.Spawn()
                Bomb.ForcePlayerToCarry(Starter)
                Sleep(FuseSeconds)
                # No agent passed: ExplodeEvent sends the last carrier
                Bomb.Explode()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnExploded(MaybeLoser:?agent, CaughtInBlast:[]agent):void =
        if (Loser := MaybeLoser?):
            PenaltyScore.Activate(Loser)
```

By default, one object appears when the game starts, explodes when it hits something after being thrown or dropped, and appears again five seconds later. For a bomb that goes off after exactly 20 seconds, turn these five options off in the Details panel.

- *Spawn Automatically*
- *Respawn Automatically*
- *Explode on Throw Impact*
- *Explode on Collision*
- *Carryable Takes Damage*

`ForcePlayerToCarry` puts the object into a player's hands even from far away. It takes a `player`, not an `agent`, so convert with `player[Agent]` first. Nothing happens for someone in a vehicle or excluded by the device's filters. `PickUpEvent` tells you that it worked.

`CarryingAgent` is who holds it now, and `CarryableObjectTransform` is where it is. Both can be empty, so unwrap them with `?`.

### Reacting to letting go
Different ways of letting go send different events.

| Event | When it is sent |
| --- | --- |
| `DropEvent` | Dropped, including being forced to drop by elimination, entering a vehicle and so on |
| `ThrowEvent` | Thrown |
| `ReleaseEvent` | Let go for any reason: both of the above, plus despawning or being taken by another player |

For something that lasts while carrying, such as slower movement, start it on `PickUpEvent` and undo it on `ReleaseEvent`. If you only undo it on `DropEvent`, a player who throws the object stays slow.

### Reacting to hits
`AgentCollideEvent` is sent even when the damage is 0. Its [carryable_spawner_agent_impact_result](../carryable_spawner_agent_impact_result/README.md) holds who threw it, who was hit, the damage, and whether it was a direct hit from a throw. In dodgeball, calling a player out only when `ImpactedFromThrow?` succeeds leaves out those who touched a rolling ball.

## Behavior and notes
- There is only ever one object. Calling `Spawn` while it exists does not add another.
- `Despawn` removes the object even while someone carries it (v44.00). `Disable` removes it too.
- The object is gone after an explosion (v44.00). With *Respawn Automatically* on, it comes back after five seconds by default. To decide the moment in code, turn it off and call `Spawn`.
- The `?agent` in `ExplodeEvent` is the one passed to `Explode(Agent)` or the one who destroyed the object. If there is neither, it is the last carrier.
- The health and damage variables map to settings in the Details panel, some under another name: `ImpactDamage` is *Impact Character Damage* and `CanTakeDamage` is *Takes Damage*. `ImpactDamage` is scaled by how hard the object hits.

## Declaration
```verse
# Used to spawn a carryable object into the experience.
carryable_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Spawn the carryable from the device if it doesn't currently exist.
    Spawn<public>():void = external {}

    # Despawn the carryable, if it exists.
    Despawn<public>():void = external {}

    # Signaled when the carryable spawns, either by the `Spawn` function, or by timer.
    SpawnEvent<public>:listenable(tuple()) = external {}

    # Fails if the carryable does not exist in-world.
    IsSpawned<public>()<decides><reads>:void = external {}

    # Explode the carryable, if it exists.
    Explode<public>():void = external {}

    # Explode the carryable, if it exists.
    # Assigns the provided `agent` as the explosion instigator.
    Explode<public>(Agent:agent):void = external {}

    # Signaled when the carryable explodes.
    # Returns the instigating `agent`, if one exists.
    #  * The `agent` provided to the *Explode* function, or the agent who dealt lethal damage to the carryable.
    #  * Otherwise, the `agent` who most recently carried the item.
    # Returns an array of `agent`s affected by the explosion.
    ExplodeEvent<public>:listenable(tuple(?agent, []agent)) = external {}

    # Forces the carryable to be carried by the provided `player`, teleporting it into their hands.
    # If not in a viable state to carry the item (such as in a vehicle), or if the `player` fails the device's filters, it is ignored.
    ForcePlayerToCarry<public>(Player:player):void = external {}

    # Signaled when `agent` picks up the carryable.
    PickUpEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` drops the carryable.
    # Includes manual drop as well as force drop, which can occur on entering a state that doesn't support carrying, such as elimination.
    DropEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` throws the carryable.
    ThrowEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` stops carrying the carryable.
    # This includes dropping, throwing, despawning, or force pickup by another player.
    ReleaseEvent<public>:listenable(agent) = external {}

    # Signaled when the carryable collides with an agent.
    # Damage applied is based off the collision velocity, as well as the device's *Impact Damage* settings.
    # This event will fire even if the damage applied is 0.
    AgentCollideEvent<public>:listenable(carryable_spawner_agent_impact_result) = external {}

    # The `agent` carrying the carryable, if one exists.
    var<private> CarryingAgent<public>:?agent = external {}

    # The carryable transform, if the carryable exists in-world.
    var<private> CarryableObjectTransform<public>:?(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Maps to the device option for *Initial Spawn Velocity*.
    # The velocity (in meters per second) applied to the carryable when it first spawns.
    var InitialSpawnVelocity<public>:float = external {}

    # Maps to the device option for *Initial Spawn Angle*.
    # The angle (in degrees) of the cone from which the carryable will be randomly tossed when it first spawns.
    var InitialSpawnAngle<public>:float = external {}

    # Maps to the device option for *Takes Damage*.
    # Whether or not the carryable takes damage / can be destroyed.
    var CanTakeDamage<public>:logic = external {}

    # Maps to the device option for *Starting Health*.
    # Describes how much health the carryable spawns with.
    var StartingHealth<public>:float = external {}

    # Maps to the device option for *Impact Character Damage*.
    # Describes how much damage is done to characters hit by the carryable.
    # This value is scaled by the impact magnitude to calculate the applied damage.
    var ImpactDamage<public>:float = external {}

    # Maps to the device option for *Impact Environmental Damage*.
    # Describes how much damage is done to world objects hit by the carryable.
    # This value is scaled by the impact magnitude to calculate the applied damage.
    var ImpactEnvironmentalDamage<public>:float = external {}

    # Maps to the device option for *Explosion Character Damage*.
    # Describes how much damage is done to characters caught in the carryable explosion.
    var ExplosionDamage<public>:float = external {}

    # Maps to the device option for *Explosion Environmental Damage*.
    # Describes how much damage is done to world objects caught in the carryable explosion.
    var ExplosionEnvironmentalDamage<public>:float = external {}

    # Maps to the device option for *Explosion Radius*.
    # Describes the radius (in meters) of the carryable explosion.
    var ExplosionRadius<public>:float = external {}

    # Maps to the device option for *Explosion Impulse*.
    # Describes the strength of the knockback impulse applied by the carryable explosion.
    var ExplosionImpulse<public>:float = external {}

    # Set the mesh of the carryable.
    # This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
    SetCarryableMesh<public>(Mesh:mesh):void = external {}

    # Set the material of the carryable.
    # Index describes which material index on the mesh the material will apply to.
    # This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
    SetCarryableMaterial<public>(Material:material, ?Index:int = external {}):void = external {}

    # Enables this device, allowing it to listen for inputs and send events.
    Enable<override>():void = external {}

    # Disables this device, preventing it from listening for inputs and sending events.
    # When disabled, the carryable is unspawned, if it exists.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it is disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SpawnEvent` | `listenable(tuple())` | Signaled when the carryable spawns, either by the `Spawn` function or by timer. |
| `ExplodeEvent` | `listenable(tuple(?agent, []agent))` | Signaled when the carryable explodes. Sends the instigator, or else the last carrier, and an array of `agent`s affected by the explosion. |
| `PickUpEvent` | `listenable(agent)` | Signaled when `agent` picks up the carryable. |
| `DropEvent` | `listenable(agent)` | Signaled when `agent` drops the carryable, including a forced drop such as on elimination. |
| `ThrowEvent` | `listenable(agent)` | Signaled when `agent` throws the carryable. |
| `ReleaseEvent` | `listenable(agent)` | Signaled when `agent` stops carrying the carryable: dropping, throwing, despawning, or force pickup by another player. |
| `AgentCollideEvent` | `listenable(carryable_spawner_agent_impact_result)` | Signaled when the carryable collides with an agent, even if the damage applied is 0. |
| `CarryingAgent` | `?agent` | The `agent` carrying the carryable, if one exists. Read-only. |
| `CarryableObjectTransform` | `?(/UnrealEngine.com/Temporary/SpatialMath:)transform` | The carryable transform, if the carryable exists in-world. Read-only. |
| `InitialSpawnVelocity` | `var float` | Maps to the device option for *Initial Spawn Velocity*. The velocity (in meters per second) applied to the carryable when it first spawns. |
| `InitialSpawnAngle` | `var float` | Maps to the device option for *Initial Spawn Angle*. The angle (in degrees) of the cone from which the carryable will be randomly tossed when it first spawns. |
| `CanTakeDamage` | `var logic` | Maps to the device option for *Takes Damage*. Whether or not the carryable takes damage / can be destroyed. |
| `StartingHealth` | `var float` | Maps to the device option for *Starting Health*. Describes how much health the carryable spawns with. |
| `ImpactDamage` | `var float` | Maps to the device option for *Impact Character Damage*. Describes how much damage is done to characters hit by the carryable. This value is scaled by the impact magnitude to calculate the applied damage. |
| `ImpactEnvironmentalDamage` | `var float` | Maps to the device option for *Impact Environmental Damage*. Describes how much damage is done to world objects hit by the carryable. This value is scaled by the impact magnitude to calculate the applied damage. |
| `ExplosionDamage` | `var float` | Maps to the device option for *Explosion Character Damage*. Describes how much damage is done to characters caught in the carryable explosion. |
| `ExplosionEnvironmentalDamage` | `var float` | Maps to the device option for *Explosion Environmental Damage*. Describes how much damage is done to world objects caught in the carryable explosion. |
| `ExplosionRadius` | `var float` | Maps to the device option for *Explosion Radius*. Describes the radius (in meters) of the carryable explosion. |
| `ExplosionImpulse` | `var float` | Maps to the device option for *Explosion Impulse*. Describes the strength of the knockback impulse applied by the carryable explosion. |

## Functions
| Function | Description |
| --- | --- |
| `Spawn` | Spawns the carryable from the device if it doesn't currently exist. |
| `Despawn` | Despawns the carryable, if it exists. |
| `IsSpawned` | Succeeds if the carryable exists in-world. |
| `Explode` | Explodes the carryable, if it exists. If you pass `Agent`, they are the explosion instigator. |
| `ForcePlayerToCarry` | Teleports the carryable into the hands of `Player`. Ignored if they cannot carry it. |
| `SetCarryableMesh` | Sets the mesh of the carryable, both for the current one and those spawned later. |
| `SetCarryableMaterial` | Sets the material at `?Index` on the mesh, both for the current carryable and those spawned later. |
| `Enable` | Enables this device, allowing it to listen for inputs and send events. |
| `Disable` | Disables this device and despawns the carryable, if it exists. |
| `IsEnabled` | Succeeds if the device is enabled, fails if it is disabled. |

## Related
- [Notes on classic devices](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
