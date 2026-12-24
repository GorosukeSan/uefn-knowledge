# spire_spike_device

> Summary: A pillar that knocks back people who come near. It drops loot when destroyed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It is an obstacle that is both a chest and a trap: can you break it before it knocks you away? For an enemy that shoots, use [scout_spire_device](../scout_spire_device/README.md).

People who are knocked back take no damage, not even from the fall. It breaks positions rather than eliminating anyone.

## How to use it
This pillar ignores people who come near and starts charging when it is shot. It returns 30 seconds after it is destroyed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shot_charged_spike_device := class(creative_device):

    @editable
    Spike:spire_spike_device = spire_spike_device{}

    @editable
    RespawnSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        set Spike.ShouldChargeKnockbackOnPlayerProximity = false
        set Spike.ShouldKnockbackChargeFromTakingDamage = true
        set Spike.KnockbackChargeTimerLength = 2.0
        set Spike.KnockbackTriggerRange = 6.0
        # Spawn the first one here too, so it works whatever the start setting is
        Spike.Spawn()
        loop:
            Spike.DestroyEvent.Await()
            Sleep(RespawnSeconds)
            Spike.Spawn()
```

Two things can start the charge, and each has its own switch.

- `ShouldChargeKnockbackOnPlayerProximity`: someone enters the range
- `ShouldKnockbackChargeFromTakingDamage`: it takes damage

With the damage switch, a hit during the charge restarts the timer. It will not knock anyone back while it is being hit continuously, so rapid-fire weapons have the advantage.

To drive it from code, `ChargeKnockback` starts the charge and `Knockback` fires at once.

## Behavior and notes
- Setting `KnockbackChargeTimer` (the remaining time) changes not only the current charge but also the length of later ones. It reads `0.0` when nothing is charging.
- `KnockbackTriggerRange` is both the distance that triggers it and the range it affects, in meters (2-10).
- Loot drops with `Destroy`, not with `Despawn`. Set `CanGrantItems` to `false` to drop nothing even when destroyed.
- Setting `CurrentHealth` to `0.0` or less destroys it. Changing `MaxHealth` scales the current health by the same ratio.

## Declaration
```verse
# A Destroyable environment prop that when destroyed, drops loot. When players approach the Spire Spike, they start a countdown to a knockback ability. When players are knocked back, they do not receive damage from the knockback ability or take fall damage. They can destroy structures near the knockback location. Damaging the spike can also start the countdown to the knockback or restart the countdown if it is already started.
spire_spike_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when the Spire Spike does its knockback ability.
    KnockbackEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire Spike is destroyed.
    # Includes the `agent` that destroyed it, if any.
    DestroyEvent<public>:listenable(?agent) = external {}

    # Destroy the Spire Spike. Will cause the Spire Spike to drop its loot.
    Destroy<public>(Instigator:?agent):void = external {}

    # Spawn the Spire Spike. Resets CurrentHealth back to max health. Resets any timers currently active.
    Spawn<public>():void = external {}

    # Despawns the Spire Spike. It will not drop loot.
    Despawn<public>():void = external {}

    # Returns if Spire Spike is currently spawned.
    IsSpawned<public>()<transacts><decides>:void = external {}

    # The current health of the Spire Spike. Setting to `0.0` or negative will destroy the Spire Spike. Clamps to the maximum of MaxHealth.
    var CurrentHealth<public>:float = external {}

    # The max health of the Spire Spike. Must be greater than or equal to `1.0`. Current health will be scaled up or down based on the scale difference between the old and new MaxHealth.
    var MaxHealth<public>:float = external {}

    # Determines if the Spire Spike can take any damage.
    var IsInvulnerable<public>:logic = external {}

    # Determine if the Spire Spike should drop loot when destroyed or not.
    var CanGrantItems<public>:logic = external {}

    # Determines if the knockback ability should charge once a player has entered the trigger range.
    var ShouldChargeKnockbackOnPlayerProximity<public>:logic = external {}

    # Determines if taking damage should start the knockback charge timer. If the timer was already active and this is true, taking damage will restart the timer.
    var ShouldKnockbackChargeFromTakingDamage<public>:logic = external {}

    # The range (in meters) a player needs to be within to trigger the proximity countdown. This is also the range of the knockback abilities affected targets. Clamped between `2.0` and `10.0`.
    var KnockbackTriggerRange<public>:float = external {}

    # Horizontal force on the knockback ability. Clamped between `0.0` and `100.0`.
    var HorizontalKnockbackMultiplier<public>:float = external {}

    # Vertical force on the knockback ability. Clamped between `0.0` and `100.0`.
    var VerticalKnockbackMultiplier<public>:float = external {}

    # Additive vertical force on the knockback ability. Clamped between `0.0` and `100.0`.
    var AdditionalVerticalKnockback<public>:float = external {}

    # Determines if structures should be destroyed if a player is knocked back into them.
    var ShouldKnockbackDestroyStructures<public>:logic = external {}

    # The length of the knockback charge timer in seconds, regardless of the timer's current state. Clamped between `0.0` and `60.0`.
    var KnockbackChargeTimerLength<public>:float = external {}

    # The remaining time (in seconds) on the knockback charge timer. Clamped between `0.0` and `60.0`.
    #  * When setting, this also sets the length of this Spire Spike's future knockback charge timers.
    #  * If there is no active timer, getting returns `0.0`.
    var KnockbackChargeTimer<public>:float = external {}

    # Force the Spire Spike to trigger its knockback ability immediately.
    Knockback<public>():void = external {}

    # Force begins the knockback charge timer. Will restart the charge timer if already active.
    ChargeKnockback<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `KnockbackEvent` | `listenable(tuple())` | Arrives when it uses its knockback. |
| `DestroyEvent` | `listenable(?agent)` | Arrives when it is destroyed. Sends the `agent` who did it, if any. |
| `CurrentHealth` | `float` | The current health. `0.0` or less destroys it. |
| `MaxHealth` | `float` | The maximum health (at least 1). Changing it scales the current health. |
| `IsInvulnerable` | `logic` | Whether it is protected from damage. |
| `CanGrantItems` | `logic` | Whether it drops loot when destroyed. |
| `ShouldChargeKnockbackOnPlayerProximity` | `logic` | Whether someone entering the range starts the charge. |
| `ShouldKnockbackChargeFromTakingDamage` | `logic` | Whether damage starts the charge, or restarts one in progress. |
| `KnockbackTriggerRange` | `float` | The distance that triggers it and the range it affects (2-10 m). |
| `HorizontalKnockbackMultiplier` | `float` | Horizontal force (0-100). |
| `VerticalKnockbackMultiplier` | `float` | Vertical force (0-100). |
| `AdditionalVerticalKnockback` | `float` | Extra vertical force added on top (0-100). |
| `ShouldKnockbackDestroyStructures` | `logic` | Whether structures that people are knocked into are destroyed. |
| `KnockbackChargeTimerLength` | `float` | Length of the charge in seconds (0-60). |
| `KnockbackChargeTimer` | `float` | Remaining charge time in seconds (0-60). Setting it also changes later charges. |

## Functions
| Function | Description |
| --- | --- |
| `Destroy` | Destroys it and drops the loot. Takes an optional instigator. |
| `Spawn` | Spawns it with full health and no active timers. |
| `Despawn` | Removes it without dropping loot. |
| `IsSpawned` | Succeeds if it is spawned. |
| `Knockback` | Uses the knockback immediately. |
| `ChargeKnockback` | Starts the charge, or restarts one in progress. |
