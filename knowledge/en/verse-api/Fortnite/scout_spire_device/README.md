# scout_spire_device

> Summary: A small spire that shoots a laser at people who come near. Verse can turn its invulnerable shield on and off.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a lookout that blocks a passage or a gate before the boss. For a boss with several abilities, use [overlord_spire_device](../overlord_spire_device/README.md). The states shared by both are explained in [has_spire_functionality](../has_spire_functionality/README.md).

## How to use it
The shield on this spire stays up until every generator button has been pressed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shielded_spire_device := class(creative_device):

    @editable
    Spire:scout_spire_device = scout_spire_device{}

    @editable
    Generators:[]button_device = array{}

    var PressedCount:int = 0

    AllPressedEvent:event() = event(){}

    OnBegin<override>()<suspends>:void =
        Spire.Enable()
        Spire.Spawn()
        set Spire.IsShieldActive = true
        Subscriptions := for (Generator : Generators):
            Generator.SetMaxTriggerCount(1)
            Generator.InteractedWithEvent.Subscribe(OnGeneratorPressed)
        AllPressedEvent.Await()
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Spire.IsShieldActive = false

    OnGeneratorPressed(Agent:agent):void =
        set PressedCount += 1
        if (PressedCount = Generators.Length):
            AllPressedEvent.Signal()
```

While the shield is active, no amount of shooting does damage. Once it is gone, the spire can be destroyed as usual. The buttons can be pressed in any order, and each works only once so that pressing the same one again does not count.

### Tuning the laser
`LaserChargeTime` decides how easy it is to dodge, and `LaserCooldownTime` how long until the next shot. `LasersPerCharge` is how many people it can shoot per charge. With 1, the others can move while one person is targeted.

Play a warning on `BeginChargeLaserEvent`, and the charge time becomes the time to dodge. `EndChargeAndFireLaserEvent` arrives once per shot, however many people are hit.

## Behavior and notes
- `Despawn` removes it at once without effects. To have it count as destroyed, use `Destroy`.
- While despawned, `IsEnabled[]` reports whether it will be enabled the next time it is spawned. To know whether it can fight now, check `IsSpawned[]` as well.
- Its default health was 500 (v44.00).

## Declaration
```verse
# A boss-like environmental encounter that will attack players with different abilities
scout_spire_device<public> := class<concrete><final>(creative_device_base, has_spire_functionality):
    # Enable the device, causing the Spire to become activated when players are within the `Activation Distance`.
    #  * Does nothing if the Spire is destroyed or already enabled.
    Enable<override>():void = external {}

    # Disable the device which causes the Spire to become deactivated, stopping the behaviors and attacks, as well as preventing activation when players are within the `Activation Distance`.
    #  * Does nothing if the Spire is destroyed or already disabled.
    Disable<override>():void = external {}

    # Succeeds if the Spire is enabled and fails if it is disabled.
    #  * While disabled, the Spire is inactive: it will not react to players or take damage.
    #  * If the Spire is currently despawned, this function instead reports the enabled state the Spire will have the next time it is spawned.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Determines the distance where approaching players activate the Spire.
    #  * Values are clamped between `500.0` and `10000.0` cm
    var ActivationDistance<override>:float = external {}

    # If this Spire is currently activated.
    #  * Succeeds if activated. Fails if deactivated
    #  * An activated Spire will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
    IsActivated<override>()<transacts><decides>:void = external {}

    # Triggers when the Spire becomes activated from players entering the `Activation Distance`
    ActivateEvent<override>:listenable(?agent) = external {}

    # Triggers when the Spire becomes deactivated, either from players leaving the `Activation Distance`
    DeactivateEvent<override>:listenable(tuple()) = external {}

    # Spawns the Spire, causing it to become visible and enabling collision
    #  *  Does nothing if the Spire is already spawned or destroyed.
    Spawn<override>():void = external {}

    # Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
    IsSpawned<override>()<transacts><decides>:void = external {}

    # Sets the Spire's health to zero, destroying it.
    #  *  Does nothing if the Spire has not spawned or is already destroyed.
    Destroy<override>():void = external {}

    # Succeeds if this Spire's health has reached 0. Fails otherwise.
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

    # Determines if a Spire-specific icon should be displayed on the map while the Spire is spawned.
    var ShowMapIcon<override>:logic = external {}

    # Hides the spire immediately without playing any vfx
    #  * Does nothing if the Spire is already destroyed or despawned.
    Despawn<public>():void = external {}

    # If the invulnerable shield for this Spire is active. While active, the Spire cannot take damage.
    #  * Setting this value does nothing if the Spire is destroyed.
    var IsShieldActive<public>:logic = external {}

    # Determines how much total damage the laser attack does to players.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToPlayers<public>:float = external {}

    # Determines how much total damage the laser attack does to vehicles.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToVehicles<public>:float = external {}

    # Determines how much total damage the laser attack does to buildings.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToBuildings<public>:float = external {}

    # Determines how much total damage the laser attack does to wildlife.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToWildlife<public>:float = external {}

    # Determines how much total damage the laser attack does to creatures.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToCreatures<public>:float = external {}

    # Determines how much total damage the laser attack does to guards.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToGuards<public>:float = external {}

    # Determines the time it takes for the Spire to charge up its laser attack.
    #  * Values are clamped between `0.5` and `60.0`
    var LaserChargeTime<public>:float = external {}

    # Determines the amount of time that the Spire must wait to use the laser attack after previously using it.
    #  * Values are clamped between `0.5` and `60.0`
    var LaserCooldownTime<public>:float = external {}

    # Determines the multiplicative horizontal force of the impulse applied to targets of the laser attack based on distance.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserHorizontalImpulseForce<public>:float = external {}

    # Determines the multiplicative vertical force of the impulse applied to targets of the laser attack based on distance.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserVerticalImpulseForce<public>:float = external {}

    # Determines the additive vertical force of the impulse applied to targets of the laser attack.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAdditionalVerticalImpulseForce<public>:float = external {}

    # Determines the number of targets the Spire can shoot lasers at per charged attack.
    #  * Values are clamped between `1` and `50`
    var LasersPerCharge<public>:int = external {}

    # Determines the radius of the blast from where the laser hits.
    #  * Values are clamped between `100.0` and `1000.0`
    var LaserEffectRadius<public>:float = external {}

    # Triggers when the Spire begins its laser attack
    BeginChargeLaserEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire shoots its laser attack. Triggers once, even if it shoots at multiple targets
    EndChargeAndFireLaserEvent<public>:listenable(tuple()) = external {}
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
| `IsShieldActive` | `logic` | Whether the invulnerable shield is on. Setting it after destruction does nothing. |
| `LaserAttackDamageToPlayers` | `float` | Damage from the laser to players. |
| `LaserAttackDamageToVehicles` | `float` | Damage from the laser to vehicles. |
| `LaserAttackDamageToBuildings` | `float` | Damage from the laser to buildings. |
| `LaserAttackDamageToWildlife` | `float` | Damage from the laser to wildlife. |
| `LaserAttackDamageToCreatures` | `float` | Damage from the laser to creatures. |
| `LaserAttackDamageToGuards` | `float` | Damage from the laser to guards. |
| `LaserChargeTime` | `float` | Seconds it charges before firing (0.5-60). |
| `LaserCooldownTime` | `float` | Seconds until it can use the laser again (0.5-60). |
| `LaserHorizontalImpulseForce` | `float` | Horizontal push on targets, scaled by distance (0-10000). |
| `LaserVerticalImpulseForce` | `float` | Vertical push on targets, scaled by distance (0-10000). |
| `LaserAdditionalVerticalImpulseForce` | `float` | Extra vertical push added on top (0-10000). |
| `LasersPerCharge` | `int` | Targets it can shoot per charge (1-50). |
| `LaserEffectRadius` | `float` | Radius of the blast around the hit (100-1000). |
| `BeginChargeLaserEvent` | `listenable(tuple())` | Arrives when it begins the laser attack. |
| `EndChargeAndFireLaserEvent` | `listenable(tuple())` | Arrives when it fires. Once per shot, however many targets. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables it, so it activates when players come near. |
| `Disable` | Disables it, stopping attacks and reactions. |
| `IsEnabled` | Succeeds if enabled. While despawned, reports the state for the next spawn. |
| `IsActivated` | Succeeds if it is activated. |
| `Spawn` | Brings it out. Does nothing if it is already out or destroyed. |
| `IsSpawned` | Succeeds if it is spawned. |
| `Destroy` | Destroys it. Does nothing if it is not out. |
| `IsDestroyed` | Succeeds if it is destroyed. |
| `Reset` | Returns it to its initial state. |
| `Despawn` | Hides it immediately without effects. |
