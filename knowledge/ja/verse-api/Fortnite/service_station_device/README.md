# service_station_device

> 要約: 車両の給油と修理を自動で行うサービスステーションのデバイス。体力・ダメージ・有効化に対応し、車両の入退場や給油・修理の開始と終了のイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A one stop automated refueling and repairing station for your vehicles.
service_station_device<public> := class<concrete><final>(creative_device_base, healthful, damageable, enableable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `VehicleEnteredEvent` | `VehicleEnteredEvent<public>:listenable(fort_vehicle) = external {}` | Fires when a vehicle enters the service station, returns the vehicle that entered. |
| `VehicleExitedEvent` | `VehicleExitedEvent<public>:listenable(fort_vehicle) = external {}` | Fires when a vehicle leaves the service station, returns the vehicle that exited. |
| `VehicleFuelingBeginEvent` | `VehicleFuelingBeginEvent<public>:listenable(fort_vehicle) = external {}` | Fires on the first tick of a vehicle refueling, returns the refueled vehicle. |
| `VehicleFuelingEndEvent` | `VehicleFuelingEndEvent<public>:listenable(fort_vehicle) = external {}` | Fires when a vehicle is at full fuel, returns the refueled vehicle. |
| `VehicleRepairBeginEvent` | `VehicleRepairBeginEvent<public>:listenable(fort_vehicle) = external {}` | Fires when a vehicle starts repairing, returns the repaired vehicle. |
| `VehicleRepairEndEvent` | `VehicleRepairEndEvent<public>:listenable(fort_vehicle) = external {}` | Fires when a vehicle is at full health, returns the repaired vehicle. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetHealth](GetHealth.md) | Returns the health state of the object. This value will between 0.0 and `GetMaxHealth` |
| [SetHealth](SetHealth.md) | Sets the health state of the object to `Health`. * Health state will be clamped between 1.0 and `GetMaxHealth`. * Health |
| [GetMaxHealth](GetMaxHealth.md) | Returns the maximum health of the object. This value will be between 1.0 and Inf. |
| [SetMaxHealth](SetMaxHealth.md) | Sets the maximum health state of the object. * MaxHealth will be clamped between 1.0 and Inf. * Current health state wil |
| [Damage](Damage.md) | Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage. Use `Damag |
| [DamagedEvent](DamagedEvent.md) | Signaled when damage is applied to the `damageable` object. |
| [Enable](Enable.md) | Enable this object. |
| [Disable](Disable.md) | Disable this object. |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it's disabled. |
| [IsAnyVehicleInside](IsAnyVehicleInside.md) | Check if any vehicle is inside the service station. |
