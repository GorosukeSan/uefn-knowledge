# boost_pad_rocketracing_device

> 要約: 上を走る Rocket Racing の乗り物に速度を加えるブーストパッド。`enableable` を実装する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A boost pad that applies speed to Rocket Racing Vehicles driving over it.
boost_pad_rocketracing_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TriggerEvent` | `TriggerEvent<public>:listenable(?agent) = external {}` | Signals when a Rocket Racing Vehicle triggers this device, returning the `agent` driving the instigating vehicle, if applicable. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enable this device. While enabled, this applies speed to Rocket Racing Vehicles driving over it. |
| [Disable](Disable.md) | Disable this device. While disabled, this will not affect Rocket Racing Vehicles driving over it. |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is enabled, fails if it's disabled. |
