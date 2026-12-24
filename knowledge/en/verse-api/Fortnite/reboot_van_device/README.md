# reboot_van_device

> Summary: A Reboot Van that brings eliminated teammates back into the game.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it in team games to leave a way to save eliminated teammates. If everyone should simply come back automatically, the respawn options in the island settings are enough. The Reboot Van that players can drive is [vehicle_spawner_drivable_reboot_van_device](../vehicle_spawner_drivable_reboot_van_device/README.md). Both share [reboot_van_interface](../reboot_van_interface/README.md).

## How to use it
Late in the match this example makes the recharge longer, and it turns the van off for the final minute.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reboot_van_schedule_device := class(creative_device):

    @editable
    RebootVans:[]reboot_van_device = array{}

    @editable
    EarlySeconds:float = 300.0

    @editable
    LateSeconds:float = 240.0

    OnBegin<override>()<suspends>:void =
        Sleep(EarlySeconds)
        for (RebootVan : RebootVans):
            set RebootVan.RechargeTimerLength = 120.0
        Sleep(LateSeconds)
        # From here on, eliminated players stay out
        for (RebootVan : RebootVans):
            RebootVan.DisableReboot()
```

`RechargeTimerLength` is the length of future recharges, and `RechargeTimer` is the time left now. To shorten the current wait as well, change both. Setting `RechargeTimer` does nothing when no recharge is running.

### Making it easier to bring teammates back
- `RebootProgressDecay` decides how progress drops when someone lets go. See [reboot_progress_decay_behavior](../reboot_progress_decay_behavior/README.md) for the values.
- To bring people back without picking up their card, set `CanPurchaseRebootCard` to `true` and choose the price with [reboot_card_purchase_options](../reboot_card_purchase_options/README.md).

## Behavior and notes
- `RebootEvent` sends the person who started the reboot, not the ones who came back.

## Declaration
```verse
# Allow players to bring eliminated teammates back into the game.
reboot_van_device<public> := class<concrete><final>(creative_device_base, reboot_van_interface):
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
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `RechargeCompleteEvent` | `listenable(?agent)` | Arrives when it has recharged. Sends the last person who used it, if any. |
| `RebootEvent` | `listenable(agent)` | Sends the person who started the reboot when it completes. |
| `RechargeTimerLength` | `float` | Length of the recharge in seconds (0-3600). |
| `RechargeTimer` | `float` | Time left on the recharge (0-3600). `0.0` when none is running. |
| `RebootProgressDecay` | `reboot_progress_decay_behavior` | How progress drops while nobody is using it. |
| `DecayRateMultiplier` | `?float` | Multiplier for how fast progress drops (0.1-2.0). Only with `CustomDecay`. |
| `RebootCardPurchaseEvent` | `listenable(agent)` | Sends the person who bought a Reboot Card. |
| `CanPurchaseRebootCard` | `logic` | Whether an eliminated player's card can be bought. |
| `PurchaseRebootCardOptions` | `?reboot_card_purchase_options` | Price and other options for buying. Only used when `CanPurchaseRebootCard` is `true`. |

## Functions
| Function | Description |
| --- | --- |
| `EnableReboot` | Enables the van. |
| `DisableReboot` | Disables the van. |
| `IsEnabledReboot` | Succeeds if it is enabled. |
