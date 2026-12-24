# automated_turret_device

> Summary: A stationary turret that finds and shoots targets that come close. It has health, so players can destroy it and you can repair it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to watch a corridor or defend a base. If you want an enemy that walks around and chases players, [guard_spawner_device](../guard_spawner_device/README.md) fits better.

## How to use it
Using a terminal turns the turret over to that player's team at full health. Whoever destroys it gets a reward.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

turret_hack_device := class(creative_device):

    # Set Possible Targets to something other than Everyone
    @editable
    Turret:automated_turret_device = automated_turret_device{}

    @editable
    Terminal:button_device = button_device{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Turret.SetActivationRange(30.0)
        Turret.SetTargetRange(25.0)
        set Subscriptions = array:
            Terminal.InteractedWithEvent.Subscribe(OnHacked)
            Turret.DestroyedEvent.Subscribe(OnDestroyed)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnHacked(Agent:agent):void =
        Turret.SetTeam(Agent)
        Turret.SetHealth(Turret.GetMaxHealth())

    # Empty if something other than an agent destroyed it
    OnDestroyed(MaybeAgent:?agent):void =
        if (Attacker := MaybeAgent?):
            RewardGranter.GrantItem(Attacker)
```

`SetTeam(Agent)` puts the turret on the same team as that player. The team decides who gets shot, so this has no effect while *Possible Targets* in the Details panel is set to `Everyone`.

The turret works in two steps. Entering the range from `SetActivationRange` wakes it and sends `ActivatedEvent`, and within the range from `SetTargetRange` it looks for targets. Both are in meters and clamped to 2–100. A target range below 2 turns targeting off.

### Choosing the target
`SetTarget(Agent)` aims at a specific player, but only if they are inside the activation range, in direct line of sight, on a team allowed by *Possible Targets*, and not down but not out. Passing a distant player in v44.00 raised no error and left `GetTarget` empty. Check `TargetFoundEvent` or `GetTarget` to see whether it worked.

`ClearTarget` drops the target. If that player is still in range they are likely to be picked again, so combine it with `Disable` or `SetTargetRange(0.0)` to stop the shooting.

## Behavior and notes
- The default health was 2000 (v44.00). `SetHealth` with a value above the maximum stops at the maximum.
- **`SetMaxHealth` also scales the current health.** Doubling the maximum of a half-health turret raised its health from 1000 to 2000 (v44.00). To raise only the maximum, read `GetHealth` first and restore it with `SetHealth`.
- `HealedEvent` arrived with an amount of 0 when `Heal` was called at full health (v44.00). To count repairs, only count results whose `Amount` is above 0. `Amount` is the health actually restored, not the amount you passed.
- `ActivatedEvent`, `DamagedEvent` and `DestroyedEvent` send a `?agent`, which is empty when something other than an agent caused them.

## Declaration
```verse
# Used to create a customizable turret that can search for nearby targets.
automated_turret_device<public> := class<concrete><final>(creative_device_base, healthful, healable):
    GetHealth<override>()<transacts>:float = external {}

    SetHealth<override>(Health:float)<transacts>:void = external {}

    GetMaxHealth<override>()<transacts>:float = external {}

    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    Heal<override>(Amount:float):void = external {}

    Heal<override>(Args:healing_args):void = external {}

    HealedEvent<override>():listenable(healing_result) = external {}

    # Triggers when someone enters the activation radius while nobody else is there.
    # Sends the activating `agent`. If the activator is a non-agent then `false` is returned.
    ActivatedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret is damaged.
    # Sends the triggering `agent`. If the activator is a non-agent then `false` is returned.
    DamagedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret is destroyed.
    # Sends the triggering `agent`. If the activator is a non-agent then `false` is returned.
    DestroyedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret finds a target.
    # Sends the `agent` that was found.
    TargetFoundEvent<public>:listenable(agent) = external {}

    # Triggers when the turret loses a target.
    # Sends the `agent` that was lost.
    TargetLostEvent<public>:listenable(agent) = external {}

    # Enables the turret to rotate, target, and track.
    Enable<public>():void = external {}

    # Disables the turret, causing it to close and ignore its activation radius.
    Disable<public>():void = external {}

    # Set the turret to the Default Team.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    UseDefaultTeam<public>():void = external {}

    # Set the turret to the Wildlife & Creatures team.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    UseTeamWildlifeAndCreatures<public>():void = external {}

    # Set the turret to the same team as the supplied `Agent`.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    (/Fortnite.com/Devices/automated_turret_device:)SetTeam<public>(Agent:agent):void = external {}

    # Returns the `agent` currently targeted by the device.
    GetTarget<public>():?agent = external {}

    # Set the supplied `Agent` as the turret's target.
    #  * The target will only change if `Agent` is within the activation radius, has direct line-of-sight to the turret,
    # is on a targetable team as determined by `Possible Targets`, and is not Down But Not Out.
    SetTarget<public>(Agent:agent):void = external {}

    # Clears the turret's current target and returns the turret to searching for targets.
    #  * If the current target is still in range, it'll likely be the best target, and will be reacquired.
    #  * Combine with disabled targeting for best results.
    ClearTarget<public>():void = external {}

    # Sets the amount of damage the turret will do per shot to targets to `Damage`.
    SetDamage<public>(Damage:float):void = external {}

    # Sets the range in meters at which the turret will activate to `Range`.
    # This is clamped between `2.0` and `100.0` meters.
    SetActivationRange<public>(Range:float):void = external {}

    # Sets the range in meters at which the turret will target to `Range`.
    # This is clamped between `2.0` and `100.0` meters. Setting it lower than 2m will disable Targeting.
    SetTargetRange<public>(Range:float):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(?agent)` | Triggers when someone enters the activation radius while nobody else is there. Sends the activating `agent`, or `false` for a non-agent. |
| `DamagedEvent` | `listenable(?agent)` | Triggers when the turret is damaged. Sends the triggering `agent`. If the activator is a non-agent then `false` is returned. |
| `DestroyedEvent` | `listenable(?agent)` | Triggers when the turret is destroyed. Sends the triggering `agent`. If the activator is a non-agent then `false` is returned. |
| `TargetFoundEvent` | `listenable(agent)` | Triggers when the turret finds a target. Sends the `agent` that was found. |
| `TargetLostEvent` | `listenable(agent)` | Triggers when the turret loses a target. Sends the `agent` that was lost. |

## Functions
| Function | Description |
| --- | --- |
| `GetHealth` | Returns the current health. |
| `SetHealth` | Sets the current health, up to the maximum. |
| `GetMaxHealth` | Returns the maximum health. |
| `SetMaxHealth` | Sets the maximum health. The current health is scaled with it. |
| `Heal` | Heals the turret by an amount or a [healing_args](../healing_args/README.md). |
| `HealedEvent` | Returns the event for healing (call it with parentheses: `HealedEvent()`). It sends a [healing_result](../healing_result/README.md). |
| `Enable` | Enables the turret to rotate, target, and track. |
| `Disable` | Disables the turret, causing it to close and ignore its activation radius. |
| `UseDefaultTeam` | Sets the turret to the Default Team. Only usable if *Possible Targets* is not set to `Everyone`. |
| `UseTeamWildlifeAndCreatures` | Sets the turret to the Wildlife & Creatures team. Only usable if *Possible Targets* is not set to `Everyone`. |
| `SetTeam` | Sets the turret to the same team as `Agent`. Only usable if *Possible Targets* is not set to `Everyone`. |
| `GetTarget` | Returns the `agent` currently targeted, or `false` if there is none. |
| `SetTarget` | Sets `Agent` as the target if they are in range, in line of sight and on a targetable team. |
| `ClearTarget` | Clears the current target and returns the turret to searching. |
| `SetDamage` | Sets the damage the turret does per shot. |
| `SetActivationRange` | Sets the range in meters at which the turret activates, clamped between `2.0` and `100.0`. |
| `SetTargetRange` | Sets the range in meters at which the turret targets, clamped between `2.0` and `100.0`. A value below 2 disables targeting. |
