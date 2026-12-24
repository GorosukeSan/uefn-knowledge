# vehicle_spawner_drivable_reboot_van_device

> 要約: 運転できるリブートバンを出すデバイスです。倒された味方をゲームに戻す機能を、走る車に載せたものです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
味方の復帰場所をプレイヤーが動かせるようにしたいときに使います。場所を固定するなら[reboot_van_device](../reboot_van_device/README.md)です。車としての出し直しや乗り降りは、[vehicle_spawner_device](../vehicle_spawner_device/README.md)と同じです。

## 使い方
復帰が成功するたびに、次に使えるまでの時間を30秒ずつ延ばす例です。

（型チェック済み・v44.10）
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

    # Agent は復帰を始めた人
    OnRebooted(Agent:agent):void =
        set Van.RechargeTimerLength += ExtraSecondsPerReboot
```

時間の変数は2つあります。`RechargeTimerLength`は次からの長さ、`RechargeTimer`は今動いているタイマーの残りです。タイマーが動いていないときの`RechargeTimer`は、読むと`0.0`で、書いても何も起きません。使えるようになった時点は`RechargeCompleteEvent`で受けます。

### 復帰と蘇生は別の機能
**リブート**は倒されてゲームから抜けた味方を戻し、**リバイブ**はダウン中（DBNO）の人を蘇生席で起こします。有効・無効も`EnableReboot`と`EnableRevive`に分かれています。片方だけ使わせたいなら、もう片方を`DisableReboot`か`DisableRevive`で切ります。乗り物を出す側を止める`Disable`とは別です。

### リブートカードを売る
`CanPurchaseRebootCard`を`true`にすると、倒された味方のカードを買えるようになります。条件は`PurchaseRebootCardOptions`に[reboot_card_purchase_options](../reboot_card_purchase_options/README.md)を入れて決めます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `RechargeCompleteEvent` | `listenable(?agent)` | 再充電が終わったときに届く。最後に操作した人を渡す。 |
| `RebootEvent` | `listenable(agent)` | 復帰が終わったときに届く。始めた人を渡す。 |
| `RechargeTimerLength` | `var float` | 再充電にかかる秒数（0.0〜3600.0）。 |
| `RechargeTimer` | `var float` | 今の再充電の残り秒数。動いていないときは`0.0`で、書いても何も起きない。 |
| `RebootProgressDecay` | `var reboot_progress_decay_behavior` | 誰も操作していない間に、復帰の進み具合が減る速さの決め方。 |
| `DecayRateMultiplier` | `var ?float` | 減る速さの倍率（0.1〜2.0）。`RebootProgressDecay`が*Custom Decay*のときだけ使う。 |
| `RebootCardPurchaseEvent` | `listenable(agent)` | リブートカードが買われたときに届く。買った人を渡す。 |
| `CanPurchaseRebootCard` | `var logic` | 倒された人のカードを買えるかどうか。 |
| `PurchaseRebootCardOptions` | `var ?reboot_card_purchase_options` | カードを買う条件。`CanPurchaseRebootCard`が`true`のときだけ使う。 |
| `ReviveCompleteEvent` | `listenable(agent)` | ダウン中の人を起こし終えたときに届く。起きた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `EnableReboot` | 味方の復帰（リブート）を使えるようにする。 |
| `DisableReboot` | 味方の復帰（リブート）を使えなくする。 |
| `IsEnabledReboot` | リブートが有効なら成功し、無効なら失敗する。 |
| `EnableRevive` | ダウン中の人を起こす蘇生席を使えるようにする。 |
| `DisableRevive` | 蘇生席を使えなくする。 |
| `IsEnabledRevive` | 蘇生席が有効なら成功し、無効なら失敗する。 |

## 関連
- [reboot_van_device](../reboot_van_device/README.md)
