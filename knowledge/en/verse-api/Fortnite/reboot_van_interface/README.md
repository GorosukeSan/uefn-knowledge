# reboot_van_interface

> Summary: reboot_van_interface
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `RechargeCompleteEvent` | `RechargeCompleteEvent<public>:listenable(?agent)` | Triggers when Reboot Van has finished recharging. * `agent` is the last interacting player. |
| `RebootEvent` | `RebootEvent<public>:listenable(agent)` | Triggers when Reboot Van has finished rebooting a set of players. * `agent`is the player that started the reboot. |
| `RechargeTimerLength` | `var RechargeTimerLength<public>:float` | The length of the recharge timer in seconds, regardless of the timer's current state. Clamped between `0.0` and `3600.0`. |
| `RechargeTimer` | `var RechargeTimer<public>:float` | The remaining time (in seconds) on the recharge timer. Clamped between `0.0` and `3600.0`. * If there is no active timer, getting returns `0.0`. * If there is n |
| `RebootProgressDecay` | `var RebootProgressDecay<public>:reboot_progress_decay_behavior` | How quickly reboot progress decays when nobody is interacting with the Reboot Van. Custom Decay - Set a custom multiplier on the decay rate. Instant Reset - Ins |
| `DecayRateMultiplier` | `var DecayRateMultiplier<public>:?float` | Multiplier on the decay rate of reboot progress. Clamped between `0.1` and `2.0`. * Only used if `RebootProgressDecay` is set to `Custom Decay`. |
| `RebootCardPurchaseEvent` | `RebootCardPurchaseEvent<public>:listenable(agent)` | Triggers when a player purchases a Reboot Card. * `agent` is the player that purchased the Reboot Card. |
| `CanPurchaseRebootCard` | `var CanPurchaseRebootCard<public>:logic` | Determines if players can purchase an eliminated player's reboot card. |
| `PurchaseRebootCardOptions` | `var PurchaseRebootCardOptions<public>:?reboot_card_purchase_options` | Purchase reboot card options. * Only used if `CanPurchaseRebootCard` is `true`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [EnableReboot](EnableReboot.md) | Enable the device. |
| [DisableReboot](DisableReboot.md) | Disable the device. |
| [IsEnabledReboot](IsEnabledReboot.md) | Succeeds if the device is enabled, fails if it's disabled. |

## Notes
- Cannot be implemented or used from user code because of `<epic_internal>`.
