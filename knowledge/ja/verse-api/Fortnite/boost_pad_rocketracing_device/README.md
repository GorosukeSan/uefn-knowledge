# boost_pad_rocketracing_device

> 要約: 上を走ったRocket Racingの乗り物を加速させるパッドです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
Rocket Racingの乗り物のコースで、走ってほしい線の上に置きます。効くのはRocket Racingの乗り物だけなので、歩いている人やほかの乗り物も加速させたいなら[nitro_hoop_device](../nitro_hoop_device/README.md)を使います。反対に、減速させる仕掛けは[emp_volume_hazard_rocketracing_device](../emp_volume_hazard_rocketracing_device/README.md)です。

## 使い方
次の例は、同じ場所に重ねた加速パッドとEMPを5秒ごとに入れ替え、通るタイミングを読ませる関門です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boost_or_emp_gate_device := class(creative_device):

    @editable
    BoostPad:boost_pad_rocketracing_device = boost_pad_rocketracing_device{}

    @editable
    EmpHazard:emp_volume_hazard_rocketracing_device = emp_volume_hazard_rocketracing_device{}

    @editable
    SwapSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            EmpHazard.Disable()
            BoostPad.Enable()
            Sleep(SwapSeconds)
            BoostPad.Disable()
            EmpHazard.Enable()
            Sleep(SwapSeconds)
```

どちらも切り替えは`Enable`と`Disable`だけで、無効の間は乗り物に何もしません。片方を止めてからもう片方を動かすと、両方が同時に効く瞬間を作らずに済みます。

加速した回数を数えるなら`TriggerEvent`を使います。渡されるのは`?agent`で、運転している人がいなければ空です。

## 宣言
```verse
# A boost pad that applies speed to Rocket Racing Vehicles driving over it.
boost_pad_rocketracing_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable this device. While enabled, this applies speed to Rocket Racing Vehicles driving over it.
    Enable<override>():void = external {}

    # Disable this device. While disabled, this will not affect Rocket Racing Vehicles driving over it.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Signals when a Rocket Racing Vehicle triggers this device, returning the `agent` driving the instigating vehicle, if applicable.
    TriggerEvent<public>:listenable(?agent) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TriggerEvent` | `listenable(?agent)` | Rocket Racingの乗り物が通ったときに届く。運転している人を渡し、いなければ空。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。上を走った乗り物を加速させる。 |
| `Disable` | 無効にする。上を走っても何も起きない。 |
| `IsEnabled` | 有効なら成功する。 |
