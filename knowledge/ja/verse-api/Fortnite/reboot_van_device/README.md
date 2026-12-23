# reboot_van_device

> 要約: 倒された味方をゲームに復帰させるリブートバンのデバイス。再充電完了（`RechargeCompleteEvent`）、リブート（`RebootEvent`）、カード購入のイベントや、再充電時間・進行減衰などの設定を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RechargeCompleteEvent` | `RechargeCompleteEvent<override>:listenable(?agent) = external {}` | Triggers when Reboot Van has finished recharging. * `agent` is the last interacting player. |
| `RebootEvent` | `RebootEvent<override>:listenable(agent) = external {}` | Triggers when Reboot Van has finished rebooting a set of players. * `agent`is the player that started the reboot. |
| `RechargeTimerLength` | `var RechargeTimerLength<override>:float = external {}` | The length of the recharge timer in seconds, regardless of the timer's current state. Clamped between `0.0` and `3600.0`. |
| `RechargeTimer` | `var RechargeTimer<override>:float = external {}` | The remaining time (in seconds) on the recharge timer. Clamped between `0.0` and `3600.0`. * If there is no active timer, getting returns `0.0`. * If there is n |
| `RebootProgressDecay` | `var RebootProgressDecay<override>:reboot_progress_decay_behavior = external {}` | How quickly reboot progress decays when nobody is interacting with the Reboot Van. Custom Decay - Set a custom multiplier on the decay rate. Instant Reset - Ins |
| `DecayRateMultiplier` | `var DecayRateMultiplier<override>:?float = external {}` | Multiplier on the decay rate of reboot progress. Clamped between `0.1` and `2.0`. * Only used if `RebootProgressDecay` is set to `Custom Decay`. |
| `RebootCardPurchaseEvent` | `RebootCardPurchaseEvent<override>:listenable(agent) = external {}` | Triggers when a player purchases a Reboot Card. * `agent` is the player that purchased the Reboot Card. |
| `CanPurchaseRebootCard` | `var CanPurchaseRebootCard<override>:logic = external {}` | Determines if players can purchase an eliminated player's reboot card. |
| `PurchaseRebootCardOptions` | `var PurchaseRebootCardOptions<override>:?reboot_card_purchase_options = external {}` | Purchase reboot card options. * Only used if `CanPurchaseRebootCard` is `true`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [EnableReboot](EnableReboot.md) | Enable the device. |
| [DisableReboot](DisableReboot.md) | Disable the device. |
| [IsEnabledReboot](IsEnabledReboot.md) | Succeeds if the device is enabled, fails if it's disabled. |

## 実機での挙動
<!-- CHK:BEGIN -->
