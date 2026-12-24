# vehicle_spawner_drivable_reboot_van_device

> Summary: Spawns a Reboot Van that players can drive, putting the ability to bring back eliminated teammates on wheels.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when players should be able to move the place where teammates come back. For a fixed spot, use [reboot_van_device](../reboot_van_device/README.md). Respawning the vehicle and the enter/exit events work as described for [vehicle_spawner_device](../vehicle_spawner_device/README.md).

## How to use it
Every successful reboot makes the van take 30 seconds longer to recharge.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

escalating_reboot_device := class(creative_device):

    @editable
    Van:vehicle_spawner_drivable_reboot_van_device = vehicle_spawner_drivable_reboot_van_device{}

    @editable
    BaseSeconds:float = 60.0

    @editable
    ExtraSecondsPerReboot:float = 30.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Van.RechargeTimerLength = BaseSeconds
        set Subscriptions = array{Van.RebootEvent.Subscribe(OnRebooted)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # Agent is the player who started the reboot
    OnRebooted(Agent:agent):void =
        set Van.RechargeTimerLength += ExtraSecondsPerReboot
```

There are two timer variables. `RechargeTimerLength` is the length used from the next recharge on, and `RechargeTimer` is what is left on the running timer. With no timer running, `RechargeTimer` reads `0.0` and setting it does nothing. `RechargeCompleteEvent` tells you when the van is ready again.

### Rebooting and reviving are separate
A **reboot** brings back teammates who were eliminated, while a **revive** picks up someone who is down but not out (DBNO) in the revival seat. They are switched separately with `EnableReboot` and `EnableRevive`. To allow only one, turn the other off with `DisableReboot` or `DisableRevive`. Both are separate from `Disable`, which is for the vehicle spawner itself.

### Selling reboot cards
Set `CanPurchaseRebootCard` to `true` to let players buy an eliminated teammate's card. The conditions go in `PurchaseRebootCardOptions` as a [reboot_card_purchase_options](../reboot_card_purchase_options/README.md).

## Declaration
```verse
vehicle_spawner_drivable_reboot_van_device<public> := class<concrete><final>(vehicle_spawner_device, reboot_van_interface):
    # Enable the device.
    EnableReboot<override>():void = external {}

    # Disable the device.
    DisableReboot<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabledReboot<override>()<transacts><decides>:void = external {}

    # Triggers when Reboot Van has finished recharging.
    #  * `agent` is the last interacting player.
    RechargeCompleteEvent<override>:listenable(?agent) = external {}

    # Triggers when Reboot Van has finished rebooting a set of players.
    #  * `agent`is the player that started the reboot.
    RebootEvent<override>:listenable(agent) = external {}

    # The length of the recharge timer in seconds, regardless of the timer's current state. Clamped between `0.0` and `3600.0`.
    var RechargeTimerLength<override>:float = external {}

    # The remaining time (in seconds) on the recharge timer. Clamped between `0.0` and `3600.0`.
    #  * If there is no active timer, getting returns `0.0`.
    #  * If there is no active timer, setting does nothing.
    var RechargeTimer<override>:float = external {}

    # How quickly reboot progress decays when nobody is interacting with the Reboot Van. Custom Decay - Set a custom multiplier on the decay rate. Instant Reset - Instantly reset progress to zero. Battle Royale - Use Battle Royale's decay rate.
    var RebootProgressDecay<override>:reboot_progress_decay_behavior = external {}

    # Multiplier on the decay rate of reboot progress. Clamped between `0.1` and `2.0`.
    #  * Only used if `RebootProgressDecay` is set to `Custom Decay`.
    var DecayRateMultiplier<override>:?float = external {}

    # Triggers when a player purchases a Reboot Card.
    #  * `agent` is the player that purchased the Reboot Card.
    RebootCardPurchaseEvent<override>:listenable(agent) = external {}

    # Determines if players can purchase an eliminated player's reboot card.
    var CanPurchaseRebootCard<override>:logic = external {}

    # Purchase reboot card options.
    #  * Only used if `CanPurchaseRebootCard` is `true`.
    var PurchaseRebootCardOptions<override>:?reboot_card_purchase_options = external {}

    # Triggers when Reboot Van has finished reviving a player from DBNO.
    #  * `agent` is the player that was just revived.
    ReviveCompleteEvent<public>:listenable(agent) = external {}

    # Enable the revival seat.
    EnableRevive<public>():void = external {}

    # Disable the revival seat.
    DisableRevive<public>():void = external {}

    # Succeeds if the revival seat is enabled, fails if it's disabled.
    IsEnabledRevive<public>()<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `RechargeCompleteEvent` | `listenable(?agent)` | Triggers when the Reboot Van has finished recharging. Sends the last interacting player. |
| `RebootEvent` | `listenable(agent)` | Triggers when the Reboot Van has finished rebooting a set of players. Sends the player who started the reboot. |
| `RechargeTimerLength` | `var float` | The length of the recharge timer in seconds, regardless of the timer's current state. Clamped between `0.0` and `3600.0`. |
| `RechargeTimer` | `var float` | The remaining seconds on the recharge timer. With no active timer it reads `0.0`, and setting it does nothing. |
| `RebootProgressDecay` | `var reboot_progress_decay_behavior` | How quickly reboot progress decays when nobody is interacting with the Reboot Van: a custom multiplier, an instant reset, or Battle Royale's decay rate. |
| `DecayRateMultiplier` | `var ?float` | Multiplier on the decay rate of reboot progress, from `0.1` to `2.0`. Only used if `RebootProgressDecay` is set to `Custom Decay`. |
| `RebootCardPurchaseEvent` | `listenable(agent)` | Triggers when a player purchases a Reboot Card. Sends that player. |
| `CanPurchaseRebootCard` | `var logic` | Determines if players can purchase an eliminated player's reboot card. |
| `PurchaseRebootCardOptions` | `var ?reboot_card_purchase_options` | Purchase options for reboot cards. Only used if `CanPurchaseRebootCard` is `true`. |
| `ReviveCompleteEvent` | `listenable(agent)` | Triggers when the Reboot Van has finished reviving a player from DBNO. Sends the player who was revived. |

## Functions
| Function | Description |
| --- | --- |
| `EnableReboot` | Enables rebooting teammates. |
| `DisableReboot` | Disables rebooting teammates. |
| `IsEnabledReboot` | Succeeds if rebooting is enabled, fails if it's disabled. |
| `EnableRevive` | Enables the revival seat. |
| `DisableRevive` | Disables the revival seat. |
| `IsEnabledRevive` | Succeeds if the revival seat is enabled, fails if it's disabled. |

## Related
- [reboot_van_device](../reboot_van_device/README.md)
