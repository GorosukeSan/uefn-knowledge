# overlord_spire_device

> Summary: A boss-class spire with four abilities. Verse can change how strong and how frequent the attacks are.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a boss that carries the scene alone, such as the end of a raid. For a smaller spire with a laser, use [scout_spire_device](../scout_spire_device/README.md). For an obstacle that only knocks people back, use [spire_spike_device](../spire_spike_device/README.md).

The states (enabled, spawned, activated, destroyed) are explained in the shared [has_spire_functionality](../has_spire_functionality/README.md). This page covers what only this boss has.

## How to use it
Clouds announce this boss before it appears, and its attacks come faster once its health falls below half.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boss_fight_device := class(creative_device):

    @editable
    SummonButton:button_device = button_device{}

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    @editable
    WarningSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            SummonButton.InteractedWithEvent.Await()
            Boss.Reset()
            Boss.Enable()
            set Boss.MinimumTimeBetweenAbilities = 4.0
            set Boss.MaximumTimeBetweenAbilities = 8.0
            Boss.ShowClouds()
            Sleep(WarningSeconds)
            Boss.Spawn()
            Boss.HideClouds()
            race:
                Boss.DestroyEvent.Await()
                WatchHealth()

    # Attacks faster below half health. Never ends on its own
    WatchHealth()<suspends>:void =
        loop:
            if (Boss.Health <= Boss.MaxHealth * 0.5):
                break
            Sleep(0.5)
        set Boss.MinimumTimeBetweenAbilities = 1.0
        set Boss.MaximumTimeBetweenAbilities = 3.0
        Sleep(Inf)
```

The wait between abilities is picked at random each time between `MinimumTimeBetweenAbilities` and `MaximumTimeBetweenAbilities`. The defaults in the Details panel are 2 and 6 seconds. Lower both and the attacks come one after another.

No event reports a health change, so the code checks every 0.5 seconds. The final `Sleep(Inf)` in `WatchHealth` keeps the `race` from ending early. Without it, the boss would count as defeated as soon as its health fell below half.

The intervals are set again before every fight so that the shortened values do not carry over.

### The four abilities
| Ability | Switch | Begin and end events | Main settings |
| --- | --- | --- | --- |
| Beam | `IsBeamAttackEnabled` | `BeginBeamEvent` / `EndBeamEvent` | `BeamDuration`, `BeamArc` (degrees) |
| Homing projectiles | `IsHomingProjectileAttackEnabled` | `BeginHomingProjectileEvent` / `EndHomingProjectileEvent` | `NumberOfHomingProjectiles` (1-20) |
| Slam | `IsSlamAttackEnabled` | `BeginSlamEvent` / `EndSlamEvent` | `SlamShockwaveMaxRadius`, `SlamRecoveryTime` |
| Scream | `IsScreamAttackEnabled` | `BeginScreamEvent` / `EndScreamEvent` | Used when it spawns and each time it loses a health segment |

Setting a switch to `false` does not interrupt an attack in progress. The ability is just not used again.

**The moment after a slam is the time to attack.** The weak point is exposed while the limb is stuck in the ground. A longer `SlamRecoveryTime` extends that window. Give players a cue on `BeginSlamRecoverEvent`.

**The scream is a good cue for reinforcements.** React to `BeginScreamEvent` by spawning guards, for example. It also screams when it spawns, so in the code below the first reinforcements arrive together with the boss. *Number of Health Segments* (3 by default) decides how many more screams follow.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boss_reinforcement_device := class(creative_device):

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    @editable
    MinionSpawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            Boss.BeginScreamEvent.Await()
            MinionSpawner.Spawn()
```

Turn off *Spawn on Timer* on the [guard_spawner_device](../guard_spawner_device/README.md) so that the reinforcements do not appear early.

### Choosing whom it attacks
`SetTarget(option{Agent})` makes it focus on that person while they are within `ActivationDistance`. To return to the normal pattern, call `ClearTarget()` or `SetTarget(false)`.

Calling either one did not send `TargetChangeEvent` by itself (v44.00). When your code changes the target, start any effect right there instead of waiting for the event.

## Behavior and notes
- Its default health was 3000 (v44.00).
- `Destroy` sent one `DestroyEvent` and left the device disabled (v44.00). To fight again, call `Reset` and then `Spawn`. Calling `Reset` at half health restored full health and left it enabled, but it was no longer spawned.
- `Disable` stops its reactions and attacks. It stays spawned and takes no damage while disabled.
- `ActivationDistance` is in cm, from 500 to 10000. The digest comments give the slam radii and projectile speed in meters, but their ranges (radii start at 100) do not match the defaults in the Details panel, which are 6 meters for the initial radius and 20 meters for the shockwave. When changing them from Verse, do not type a number in meters. Read the current value and multiply it, by 1.5 for example.
- Placing it is not enough to make it appear. *Spawn at Game Start* and *Enabled at Game Start* are both off by default, so the example calls `Enable` and `Spawn`.

## Declaration
```verse
# A boss-like environmental encounter that will attack players with different abilities
overlord_spire_device<public> := class<concrete><final>(creative_device_base, has_spire_functionality):
    # Enable the device, causing the Spire to become activated when players are within the `Activation Distance`.
    #  * Does nothing if the Spire is destroyed or already enabled.
    Enable<override>():void = external {}

    # Disable the device which causes the Spire to become deactivated, stopping the behaviors and attacks, as well as preventing activation when players are within the `Activation Distance`.
    #  * Does nothing if the Spire is destroyed or already disabled.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled. Fails if the Spire is disabled. While disabled, the Spire is deactivated and will not react to approaching players, nor take damage.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Determines the distance where approaching players activate the Spire.
    #  * Values are clamped between `500.0` and `10000.0` cm
    var ActivationDistance<override>:float = external {}

    # If this Spire is currently activated.
    #  * Succeeds if activated. Fails if deactivated
    #  * An activated will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
    IsActivated<override>()<transacts><decides>:void = external {}

    # Triggers when the Spire becomes activated from players entering the `Activation Distance`
    ActivateEvent<override>:listenable(?agent) = external {}

    # Triggers when the Spire becomes deactivated, either from players leaving the `Activation Distance`
    DeactivateEvent<override>:listenable(tuple()) = external {}

    # Spawns the Spire, causing it to become visible and enabling collision
    #  *  Does nothing if the Spire is already spawned or destroyed
    Spawn<override>():void = external {}

    # Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
    IsSpawned<override>()<transacts><decides>:void = external {}

    # Sets the Spire's health to zero, destroying it.
    #  *  Does nothing if the Spire has not spawned or is already destroyed.
    Destroy<override>():void = external {}

    # Succeeds if this Spire's health has reached 0. Fails otherwise
    IsDestroyed<override>()<transacts><decides>:void = external {}

    # Triggers when the Spire is destroyed from damage or events
    #  * Includes the `agent` that destroyed it, if any.
    DestroyEvent<override>:listenable(?agent) = external {}

    # Resets the Spire to its initial state.
    (/Fortnite.com/Devices/has_spire_functionality:)Reset<override>():void = external {}

    # The maximum health of this Spire.
    var MaxHealth<override>:float = external {}

    # The Spire's current health. Clamped between 0 and `MaxHealth`.
    #  * Setting this value does nothing if the Spire is destroyed.
    var Health<override>:float = external {}

    # Determines if a Spire-specific icon should be displayed on the map while the Spire is spawned
    var ShowMapIcon<override>:logic = external {}

    # Triggers when the Spire is spawned, either from players entering the `Activation Distance` or by events.
    SpawnEvent<public>:listenable(tuple()) = external {}

    # Determines the minimum amount of time that the Spire must wait to use another ability after previously using one
    #  * The actual time to wait after each ability is chosen at random between this value and MaximumTimeBetweenAbilities
    #  * This is effectively a global cooldown across all abilities.
    #  * Values are clamped between `0.0` and `60.0` seconds
    var MinimumTimeBetweenAbilities<public>:float = external {}

    # Determines the maximum amount of time that the Spire must wait to use another ability after previously using one
    #  * The actual time to wait after each ability is chosen at random between this value and MinimumTimeBetweenAbilities
    #  * This is effectively a global cooldown across all abilities.
    #  * Values are clamped between `0.0` and `60.0` seconds
    var MaximumTimeBetweenAbilities<public>:float = external {}

    # Determines if the Spire is able to use the beam attack. Setting this to false will not interrupt the attack if it is currently in progress.
    var IsBeamAttackEnabled<public>:logic = external {}

    # Determines the amount of time that the Spire must wait to use the beam attack after previously using it
    #  * Values are clamped between `0.0` and `60.0` seconds
    var BeamCooldownTime<public>:float = external {}

    # Determines how long the Spire takes to complete the beam attack
    #  * Values are clamped between `1.0` and `60.0` seconds
    var BeamDuration<public>:float = external {}

    # Determines the distance/angle that the beam will travel
    #  * Values are clamped between `0.0` and `360.0` degrees
    var BeamArc<public>:float = external {}

    # Determines how much total damage the beam attack does per second to players.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToPlayers<public>:float = external {}

    # Determines how much total damage the beam attack does per second to vehicles.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToVehicles<public>:float = external {}

    # Determines how much total damage the beam attack does per second to buildings.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToBuildings<public>:float = external {}

    # Determines how much total damage the beam attack does per second to wildlife.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToWildlife<public>:float = external {}

    # Determines how much total damage the beam attack does per second to creatures.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToCreatures<public>:float = external {}

    # Determines how much total damage the beam attack does per second to guards.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToGuards<public>:float = external {}

    # Triggers when the Spire begins charging up its beam attack
    BeginBeamEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire finishes shooting its beam attack
    EndBeamEvent<public>:listenable(tuple()) = external {}

    # Determines if the Spire is able to use the homing projectile attack. Setting this to false will not interrupt the attack if it is currently in progress.
    var IsHomingProjectileAttackEnabled<public>:logic = external {}

    # Determines the number of homing projectiles that can be fired per attack.
    #  * Values are clamped between `1` and `20` projectiles
    var NumberOfHomingProjectiles<public>:int = external {}

    # Determines the maximum speed that homing projectiles can accelerate to.
    #  * Values are clamped between `100.0` and `5000.0` meters per second
    var HomingProjectileMaxSpeed<public>:float = external {}

    # Determines the amount of time that the Spire must wait to use the homing projectile attack after previously using it
    #  * Values are clamped between `0.0` and `60.0` seconds
    var HomingProjectileCooldownTime<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to players.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageToPlayers<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to vehicles.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageToVehicles<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to buildings.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageToBuildings<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to wildlife.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageWildlife<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to creatures.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageCreatures<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to guards.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageToGuards<public>:float = external {}

    # Triggers when the Spire starts spawning homing projectiles to fire
    BeginHomingProjectileEvent<public>:listenable(tuple()) = external {}

    # Triggers when the last homing projectile has exploded
    EndHomingProjectileEvent<public>:listenable(tuple()) = external {}

    # Determines if the Spire is able to use the slam attack. Setting this to false will not interrupt the attack if it is currently in progress.
    var IsSlamAttackEnabled<public>:logic = external {}

    # Determines the amount of time the Spire must wait to use the slam attack after previously using it
    #  * Values are clamped between `0.0` and `60.0` seconds
    var SlamCooldownTime<public>:float = external {}

    # Determines the radius that the slam attack initially affects before the shockwave spreads.
    #  * Values are clamped between `100.0` and `1000.0` meters
    var SlamInitialRadius<public>:float = external {}

    # Determines the maximum radius that the slam attack's shockwave can spread
    #  * Values are clamped between `100.0` and `5000.0` meters
    var SlamShockwaveMaxRadius<public>:float = external {}

    # Determines the time it takes for the slam attack's shockwave to reach the maximum radius.
    #  * Values are clamped between `1.0` and `30.0` seconds
    var SlamShockwaveDuration<public>:float = external {}

    # Determines the amount of time it takes for the Spire to recover from the slam attack.
    #  * Values are clamped between `0.0` and `60.0` seconds
    #  * The higher the value, the longer the weakpoint is exposed.
    var SlamRecoveryTime<public>:float = external {}

    # Determines how much total damage the slam attack does to players.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageToPlayers<public>:float = external {}

    # Determines how much total damage the slam attack does to vehicles.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageToVehicles<public>:float = external {}

    # Determines how much total damage the slam attack does to buildings.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageToBuildings<public>:float = external {}

    # Determines how much total damage the slam attack does to wildlife.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageWildlife<public>:float = external {}

    # Determines how much total damage the slam attack does to creatures.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageCreatures<public>:float = external {}

    # Determines how much total damage the slam attack does to guards.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageToGuards<public>:float = external {}

    # Triggers when the Spire begins its slam attack
    BeginSlamEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire has finished recovering from the slam attack
    EndSlamEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire begins trying to recover from the slam attack, when the appendage weakpoint is stuck in the ground.
    BeginSlamRecoverEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire finishes recovering from the slam attack and the appendage weakpoint is no longer stuck in the ground.
    EndSlamRecoverEvent<public>:listenable(tuple()) = external {}

    # Determines if the Spire is able to perform the scream attack.
    #  * The scream is an ability used when the spire drops below a health threshold. It performs an animation and events can be hooked up to it for things like spawning a wave of Guards to fight for it.
    #  * Setting this to false will not interrupt the ability if it is currently in progress.
    var IsScreamAttackEnabled<public>:logic = external {}

    # Triggers when the Spire begins to perform the scream.
    BeginScreamEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire has finished performing the scream
    EndScreamEvent<public>:listenable(tuple()) = external {}

    # Sets the main target of the Spire, causing the Spire to focus attacks on the 'TargetAgent' while they are within the `Activation Distance`.
    #  * `TargetAgent` is an invalid `agent`, this function will clear the target.
    SetTarget<public>(TargetAgent:?agent):void = external {}

    # Removes the target set from `SetTarget` and allows the Spire to return to its normal targeting pattern
    ClearTarget<public>():void = external {}

    # Triggers when the Spire's player target is changed to a different player
    TargetChangeEvent<public>:listenable(agent) = external {}

    # Succeeds if the Spire must wait until all projectiles have spawned before moving on to the next attack
    #  * Fails if the Spire will move on to the next attack when it finishes the spawning animation.
    #  * This setting is useful to make the encounter more challenging by allowing the Spire to shoot a large number of homing projectiles and to move on to another attack while they are still spawning
    var WaitForAllProjectilesToSpawnBeforeNextAttack<public>:logic = external {}

    # Fades in the preview clouds above where the Spire spawns.
    ShowClouds<public>():void = external {}

    # Fades out the preview clouds above where the Spire spawns.
    HideClouds<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivationDistance` | `float` | Players coming this close activate it (500-10000 cm). |
| `ActivateEvent` | `listenable(?agent)` | Arrives when someone comes near and it activates. |
| `DeactivateEvent` | `listenable(tuple())` | Arrives when it deactivates, for example when players leave. |
| `DestroyEvent` | `listenable(?agent)` | Arrives when it is destroyed. Sends the `agent` who did it, if any. |
| `MaxHealth` | `float` | The maximum health. |
| `Health` | `float` | The current health. Setting it after destruction does nothing. |
| `ShowMapIcon` | `logic` | Whether to show its icon on the map while spawned. |
| `SpawnEvent` | `listenable(tuple())` | Arrives when it is spawned. |
| `MinimumTimeBetweenAbilities` | `float` | Shortest wait between abilities, in seconds (0-60). |
| `MaximumTimeBetweenAbilities` | `float` | Longest wait between abilities, in seconds (0-60). |
| `IsBeamAttackEnabled` | `logic` | Whether it uses the beam. Does not interrupt one in progress. |
| `BeamCooldownTime` | `float` | Seconds until the next beam (0-60). |
| `BeamDuration` | `float` | How long the beam attack takes, in seconds (1-60). |
| `BeamArc` | `float` | The angle the beam travels (0-360 degrees). |
| `BeamDamagePerSecondToPlayers` | `float` | Damage per second from the beam to players. |
| `BeamDamagePerSecondToVehicles` | `float` | Damage per second from the beam to vehicles. |
| `BeamDamagePerSecondToBuildings` | `float` | Damage per second from the beam to buildings. |
| `BeamDamagePerSecondToWildlife` | `float` | Damage per second from the beam to wildlife. |
| `BeamDamagePerSecondToCreatures` | `float` | Damage per second from the beam to creatures. |
| `BeamDamagePerSecondToGuards` | `float` | Damage per second from the beam to guards. |
| `BeginBeamEvent` | `listenable(tuple())` | Arrives when it starts charging the beam. |
| `EndBeamEvent` | `listenable(tuple())` | Arrives when it finishes the beam. |
| `IsHomingProjectileAttackEnabled` | `logic` | Whether it uses homing projectiles. Does not interrupt an attack in progress. |
| `NumberOfHomingProjectiles` | `int` | Projectiles per attack (1-20). |
| `HomingProjectileMaxSpeed` | `float` | Top speed the projectiles can reach (100-5000). |
| `HomingProjectileCooldownTime` | `float` | Seconds until the next homing attack (0-60). |
| `HomingProjectileDamageToPlayers` | `float` | Damage from homing projectiles to players. |
| `HomingProjectileDamageToVehicles` | `float` | Damage from homing projectiles to vehicles. |
| `HomingProjectileDamageToBuildings` | `float` | Damage from homing projectiles to buildings. |
| `HomingProjectileDamageWildlife` | `float` | Damage from homing projectiles to wildlife. |
| `HomingProjectileDamageCreatures` | `float` | Damage from homing projectiles to creatures. |
| `HomingProjectileDamageToGuards` | `float` | Damage from homing projectiles to guards. |
| `BeginHomingProjectileEvent` | `listenable(tuple())` | Arrives when it starts creating the projectiles. |
| `EndHomingProjectileEvent` | `listenable(tuple())` | Arrives when the last projectile explodes. |
| `IsSlamAttackEnabled` | `logic` | Whether it uses the slam. Does not interrupt one in progress. |
| `SlamCooldownTime` | `float` | Seconds until the next slam (0-60). |
| `SlamInitialRadius` | `float` | Radius hit before the shockwave spreads (100-1000). |
| `SlamShockwaveMaxRadius` | `float` | Maximum radius of the shockwave (100-5000). |
| `SlamShockwaveDuration` | `float` | Seconds for the shockwave to reach its maximum radius (1-30). |
| `SlamRecoveryTime` | `float` | Seconds to recover from a slam (0-60). Longer exposes the weak point longer. |
| `SlamAttackDamageToPlayers` | `float` | Damage from the slam to players. |
| `SlamAttackDamageToVehicles` | `float` | Damage from the slam to vehicles. |
| `SlamAttackDamageToBuildings` | `float` | Damage from the slam to buildings. |
| `SlamAttackDamageWildlife` | `float` | Damage from the slam to wildlife. |
| `SlamAttackDamageCreatures` | `float` | Damage from the slam to creatures. |
| `SlamAttackDamageToGuards` | `float` | Damage from the slam to guards. |
| `BeginSlamEvent` | `listenable(tuple())` | Arrives when it starts the slam. |
| `EndSlamEvent` | `listenable(tuple())` | Arrives when it has finished recovering from the slam. |
| `BeginSlamRecoverEvent` | `listenable(tuple())` | Arrives when the limb is stuck and the weak point is exposed. |
| `EndSlamRecoverEvent` | `listenable(tuple())` | Arrives when the limb is no longer stuck in the ground. |
| `IsScreamAttackEnabled` | `logic` | Whether it screams at low health. |
| `BeginScreamEvent` | `listenable(tuple())` | Arrives when it starts the scream. |
| `EndScreamEvent` | `listenable(tuple())` | Arrives when it finishes the scream. |
| `TargetChangeEvent` | `listenable(agent)` | Arrives when its player target changes to a different player. |
| `WaitForAllProjectilesToSpawnBeforeNextAttack` | `logic` | Whether it waits for every projectile to spawn before the next attack. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables it, so it activates when players come near. |
| `Disable` | Disables it, stopping attacks and reactions. |
| `IsEnabled` | Succeeds if it is enabled. |
| `IsActivated` | Succeeds if it is activated. |
| `Spawn` | Brings it out. Does nothing if it is already out or destroyed. |
| `IsSpawned` | Succeeds if it is spawned. Do not use it to check for destruction. |
| `Destroy` | Destroys it. Does nothing if it is not out. |
| `IsDestroyed` | Succeeds if it is destroyed. |
| `Reset` | Returns it to its initial state. |
| `SetTarget` | Chooses whom to focus on. `false` clears it. |
| `ClearTarget` | Clears the chosen target. |
| `ShowClouds` | Fades in the preview clouds above the spawn point. |
| `HideClouds` | Fades out the preview clouds. |
