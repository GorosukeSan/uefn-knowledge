# boost_pad_rocketracing_device

> 要約: 上を走る Rocket Racing の乗り物に速度を加えるブーストパッド。`enableable` を実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TriggerEvent` | `TriggerEvent<public>:listenable(?agent) = external {}` | Rocket Racing Vehicle がこの device を作動させたときに通知し、該当する場合は作動させた乗り物を運転している `agent` を返す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。有効の間は上を走る Rocket Racing ビークルに速度を与える。 |
| `Disable` | このデバイスを無効にする。無効の間は上を走る Rocket Racing ビークルに影響しない。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する（`<decides>`）。 |
