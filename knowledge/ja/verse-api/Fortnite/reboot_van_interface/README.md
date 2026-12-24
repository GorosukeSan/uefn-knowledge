# reboot_van_interface

> 要約: リブートバンが備えるイベントや設定をまとめたインターフェース。`reboot_van_device` などが実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RechargeCompleteEvent` | `RechargeCompleteEvent<public>:listenable(?agent)` | Reboot Van のリチャージが終わったときに発生する。`agent` は最後に操作したプレイヤー。 |
| `RebootEvent` | `RebootEvent<public>:listenable(agent)` | Reboot Van が一組のプレイヤーのリブートを終えたときに発生する。`agent` はリブートを開始したプレイヤー。 |
| `RechargeTimerLength` | `var RechargeTimerLength<public>:float` | タイマーの現在の状態に関係ない、リチャージタイマーの長さ（秒）。`0.0` から `3600.0` の範囲に収められる。 |
| `RechargeTimer` | `var RechargeTimer<public>:float` | リチャージタイマーの残り時間（秒）。`0.0` から `3600.0` の範囲に収められる。動作中のタイマーがない場合、取得すると `0.0` が返り、設定しても何も起こらない。 |
| `RebootProgressDecay` | `var RebootProgressDecay<public>:reboot_progress_decay_behavior` | Reboot Van を誰も操作していないときに、リブートの進行度が減る速さ。Custom Decay は減少率に独自の倍率を設定する。Instant Reset は進行度を即座に 0 に戻す。Battle Royale は Battle Royale の減少率を使う。 |
| `DecayRateMultiplier` | `var DecayRateMultiplier<public>:?float` | リブートの進行度の減少率にかける倍率。`0.1` から `2.0` の範囲に収められる。`RebootProgressDecay` が `Custom Decay` の場合にのみ使われる。 |
| `RebootCardPurchaseEvent` | `RebootCardPurchaseEvent<public>:listenable(agent)` | プレイヤーが Reboot Card を購入したときに発生する。`agent` は Reboot Card を購入したプレイヤー。 |
| `CanPurchaseRebootCard` | `var CanPurchaseRebootCard<public>:logic` | 脱落したプレイヤーの reboot card をプレイヤーが購入できるかどうかを決める。 |
| `PurchaseRebootCardOptions` | `var PurchaseRebootCardOptions<public>:?reboot_card_purchase_options` | reboot card の購入設定。`CanPurchaseRebootCard` が `true` の場合にのみ使われる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [EnableReboot](EnableReboot.md) | デバイスを有効にする。 |
| [DisableReboot](DisableReboot.md) | デバイスを無効にする。 |
| [IsEnabledReboot](IsEnabledReboot.md) | デバイスが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。 |

## 注意点
- `<epic_internal>` のためユーザーコードからは実装・利用できない。
