# vehicle_spawner_drivable_reboot_van_device

> 要約: `vehicle_spawner_device` と `reboot_van_interface` を実装する、運転可能なリブートバンのスポナー。再充電・リブート・カード購入のイベントや、再充電時間・進行減衰などの設定を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RechargeCompleteEvent` | `RechargeCompleteEvent<override>:listenable(?agent) = external {}` | Reboot Van のリチャージが終わったときに発生する。`agent` は最後に操作したプレイヤー。 |
| `RebootEvent` | `RebootEvent<override>:listenable(agent) = external {}` | Reboot Van が一組のプレイヤーのリブートを終えたときに発生する。`agent` はリブートを開始したプレイヤー。 |
| `RechargeTimerLength` | `var RechargeTimerLength<override>:float = external {}` | タイマーの現在の状態に関係ない、リチャージタイマーの長さ（秒）。`0.0` から `3600.0` の範囲に収められる。 |
| `RechargeTimer` | `var RechargeTimer<override>:float = external {}` | リチャージタイマーの残り時間（秒）。`0.0` から `3600.0` の範囲に収められる。動作中のタイマーがない場合、取得すると `0.0` が返り、設定しても何も起こらない。 |
| `RebootProgressDecay` | `var RebootProgressDecay<override>:reboot_progress_decay_behavior = external {}` | Reboot Van を誰も操作していないときに、リブートの進行度が減る速さ。Custom Decay は減少率に独自の倍率を設定する。Instant Reset は進行度を即座に 0 に戻す。Battle Royale は Battle Royale の減少率を使う。 |
| `DecayRateMultiplier` | `var DecayRateMultiplier<override>:?float = external {}` | リブートの進行度の減少率にかける倍率。`0.1` から `2.0` の範囲に収められる。`RebootProgressDecay` が `Custom Decay` の場合にのみ使われる。 |
| `RebootCardPurchaseEvent` | `RebootCardPurchaseEvent<override>:listenable(agent) = external {}` | プレイヤーが Reboot Card を購入したときに発生する。`agent` は Reboot Card を購入したプレイヤー。 |
| `CanPurchaseRebootCard` | `var CanPurchaseRebootCard<override>:logic = external {}` | 脱落したプレイヤーの reboot card をプレイヤーが購入できるかどうかを決める。 |
| `PurchaseRebootCardOptions` | `var PurchaseRebootCardOptions<override>:?reboot_card_purchase_options = external {}` | reboot card の購入設定。`CanPurchaseRebootCard` が `true` の場合にのみ使われる。 |
| `ReviveCompleteEvent` | `ReviveCompleteEvent<public>:listenable(agent) = external {}` | Reboot Van がプレイヤーの DBNO からの蘇生を終えたときに発生する。`agent` は蘇生されたプレイヤー。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `EnableReboot` | デバイスを有効にする。 |
| `DisableReboot` | デバイスを無効にする。 |
| `IsEnabledReboot` | デバイスが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。 |
| `EnableRevive` | 復活シートを有効にする。 |
| `DisableRevive` | 復活シートを無効にする。 |
| `IsEnabledRevive` | 復活シートが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。 |
