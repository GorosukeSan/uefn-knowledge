# reboot_van_device

> 要約: 倒された仲間をゲームに戻せるリブートバンです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
チーム戦で、倒された仲間を助ける手段を残したいときに使います。待たせずに全員を自動で戻すなら、島の設定のリスポーンで足ります。乗って動かせるリブートバンは[vehicle_spawner_drivable_reboot_van_device](../vehicle_spawner_drivable_reboot_van_device/README.md)で、操作は共通の[reboot_van_interface](../reboot_van_interface/README.md)にまとまっています。

## 使い方
次の例は、試合が終盤に入ると、使った後の待ち時間を長くし、最後の1分は使えなくします。

（型チェック済み・v44.10）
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
        # ここから先は、倒されたら戻れない
        for (RebootVan : RebootVans):
            RebootVan.DisableReboot()
```

`RechargeTimerLength`は次からの待ち時間の長さ、`RechargeTimer`は今の残り時間です。今待っている分も短くしたい場合は、両方を変えます。待っていないときに`RechargeTimer`を変えても、何も起きません。

### 仲間を戻しやすくする
- 途中で手を離したときに進み具合がどう減るかは、`RebootProgressDecay`で決めます。値は[reboot_progress_decay_behavior](../reboot_progress_decay_behavior/README.md)にあります。
- 落としたカードを拾わなくても戻せるようにするなら、`CanPurchaseRebootCard`を`true`にし、値段を[reboot_card_purchase_options](../reboot_card_purchase_options/README.md)で決めます。

## 動きと注意点
- `RebootEvent`が渡すのは、リブートを始めた人です。戻ってきた人ではありません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `RechargeCompleteEvent` | `listenable(?agent)` | 待ち時間が終わり、また使えるようになったときに届く。最後に使った人がいれば渡す。 |
| `RebootEvent` | `listenable(agent)` | 仲間を戻し終えたときに、リブートを始めた人を渡す。 |
| `RechargeTimerLength` | `float` | 使った後の待ち時間の長さ（0〜3600秒）。 |
| `RechargeTimer` | `float` | 待ち時間の残り（0〜3600秒）。待っていなければ`0.0`。 |
| `RebootProgressDecay` | `reboot_progress_decay_behavior` | 誰も触っていないとき、進み具合がどう減るか。 |
| `DecayRateMultiplier` | `?float` | 進み具合が減る速さの倍率（0.1〜2.0）。`CustomDecay`のときだけ使われる。 |
| `RebootCardPurchaseEvent` | `listenable(agent)` | リブートカードを買った人を渡す。 |
| `CanPurchaseRebootCard` | `logic` | 倒された人のカードを買えるようにするか。 |
| `PurchaseRebootCardOptions` | `?reboot_card_purchase_options` | カードを買うときの値段など。`CanPurchaseRebootCard`が`true`のときだけ使われる。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `EnableReboot` | 使えるようにする。 |
| `DisableReboot` | 使えないようにする。 |
| `IsEnabledReboot` | 使える状態なら成功する。 |
