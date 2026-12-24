# reboot_van_interface

> 要約: 置いてあるリブートバンと、乗って動かせるリブートバンに共通する操作です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[reboot_van_device](../reboot_van_device/README.md)と[vehicle_spawner_drivable_reboot_van_device](../vehicle_spawner_drivable_reboot_van_device/README.md)が実装しています。自分のクラスには付けられません（`<epic_internal>`）。両方を島に置いて、まとめて止めたり待ち時間をそろえたりするときに、引数の型として使います。

## 使い方
次の例は、ボスが出ている間だけ、すべてのリブートバンを使えなくします。

（型チェック済み・v44.10）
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

関数の名前が`Enable`ではなく`EnableReboot`なのは、乗り物のスポナーの方が、乗り物としての`Enable`も持っているためです。`EnableReboot`と`DisableReboot`は、リブートの機能だけを切り替えます。

それぞれの値の意味は[reboot_van_device](../reboot_van_device/README.md)で説明しています。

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
| `PurchaseRebootCardOptions` | `?reboot_card_purchase_options` | カードを買うときの値段など。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `EnableReboot` | 使えるようにする。 |
| `DisableReboot` | 使えないようにする。 |
| `IsEnabledReboot` | 使える状態なら成功する。 |
