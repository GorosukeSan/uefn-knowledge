# emp_volume_hazard_rocketracing_device

> 要約: Rocket Racing の乗り物を減速させる設定可能な EMP ボリューム型ハザード。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A configurable EMP Volume Hazard that slows Rocket Racing Vehicles.
emp_volume_hazard_rocketracing_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TriggerEvent` | `TriggerEvent<public>:listenable(?agent) = external {}` | Signals when a Rocket Racing Vehicle triggers this device, returning the `agent` driving the instigating vehicle, if applicable. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enable this device. While enabled, this slows Rocket Racing Vehicles. |
| [Disable](Disable.md) | Disable this device. While disabled, this has no effect on Rocket Racing Vehicles. |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is enabled, fails if it's disabled. |
