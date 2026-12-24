# reboot_van_interface

> Summary: What the stationary and the drivable Reboot Van have in common.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
[reboot_van_device](../reboot_van_device/README.md) and [vehicle_spawner_drivable_reboot_van_device](../vehicle_spawner_drivable_reboot_van_device/README.md) implement it. You cannot add it to your own class (`<epic_internal>`). Use it as a parameter type when an island has both and you want to stop them or set the same recharge together.

## How to use it
This example turns off every Reboot Van while a boss is out.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boss_reboot_lock_device := class(creative_device):

    @editable
    ParkedVan:reboot_van_device = reboot_van_device{}

    @editable
    DrivableVan:vehicle_spawner_drivable_reboot_van_device = vehicle_spawner_drivable_reboot_van_device{}

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            Boss.SpawnEvent.Await()
            SetRebootAllowed(ParkedVan, false)
            SetRebootAllowed(DrivableVan, false)
            Boss.DestroyEvent.Await()
            SetRebootAllowed(ParkedVan, true)
            SetRebootAllowed(DrivableVan, true)

    SetRebootAllowed(Van:reboot_van_interface, Allowed:logic):void =
        if (Allowed?):
            Van.EnableReboot()
        else:
            Van.DisableReboot()
```

The functions are called `EnableReboot` rather than `Enable` because the vehicle spawner also has an `Enable` for the vehicle itself. `EnableReboot` and `DisableReboot` switch only the reboot feature.

[reboot_van_device](../reboot_van_device/README.md) explains the individual values.

## Declaration
```verse
reboot_van_interface<public> := interface<epic_internal>:
    # Enable the device.
    EnableReboot<public>():void

    # Disable the device.
    DisableReboot<public>():void

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabledReboot<public>()<transacts><decides>:void

    # Triggers when Reboot Van has finished recharging.
    #  * `agent` is the last interacting player.
    RechargeCompleteEvent<public>:listenable(?agent)

    # Triggers when Reboot Van has finished rebooting a set of players.
    #  * `agent`is the player that started the reboot.
    RebootEvent<public>:listenable(agent)

    # The length of the recharge timer in seconds, regardless of the timer's current state. Clamped between `0.0` and `3600.0`.
    var RechargeTimerLength<public>:float

    # The remaining time (in seconds) on the recharge timer. Clamped between `0.0` and `3600.0`.
    #  * If there is no active timer, getting returns `0.0`.
    #  * If there is no active timer, setting does nothing.
    var RechargeTimer<public>:float

    # How quickly reboot progress decays when nobody is interacting with the Reboot Van. Custom Decay - Set a custom multiplier on the decay rate. Instant Reset - Instantly reset progress to zero. Battle Royale - Use Battle Royale's decay rate.
    var RebootProgressDecay<public>:reboot_progress_decay_behavior

    # Multiplier on the decay rate of reboot progress. Clamped between `0.1` and `2.0`.
    #  * Only used if `RebootProgressDecay` is set to `Custom Decay`.
    var DecayRateMultiplier<public>:?float

    # Triggers when a player purchases a Reboot Card.
    #  * `agent` is the player that purchased the Reboot Card.
    RebootCardPurchaseEvent<public>:listenable(agent)

    # Determines if players can purchase an eliminated player's reboot card.
    var CanPurchaseRebootCard<public>:logic

    # Purchase reboot card options.
    #  * Only used if `CanPurchaseRebootCard` is `true`.
    var PurchaseRebootCardOptions<public>:?reboot_card_purchase_options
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
| `PurchaseRebootCardOptions` | `?reboot_card_purchase_options` | Price and other options for buying a card. |

## Functions
| Function | Description |
| --- | --- |
| `EnableReboot` | Enables the van. |
| `DisableReboot` | Disables the van. |
| `IsEnabledReboot` | Succeeds if it is enabled. |
