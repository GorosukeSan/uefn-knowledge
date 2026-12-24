# service_station_device

> 要約: 車両の給油と修理を自動で行うサービスステーションのデバイス。体力・ダメージ・有効化に対応し、車両の入退場や給油・修理の開始と終了のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# A one stop automated refueling and repairing station for your vehicles.
service_station_device<public> := class<concrete><final>(creative_device_base, healthful, damageable, enableable):
    # Returns the health state of the object. This value will between 0.0 and `GetMaxHealth`
    GetHealth<override>()<transacts>:float = external {}

    # Sets the health state of the object to `Health`.
    #  * Health state will be clamped between 1.0 and `GetMaxHealth`.
    #  * Health state cannot be directly set to 0.0. To eliminate `healthful` objects use the `damageable.Damage` functions instead.
    SetHealth<override>(Health:float)<transacts>:void = external {}

    # Returns the maximum health of the object. This value will be between 1.0 and Inf.
    GetMaxHealth<override>()<transacts>:float = external {}

    # Sets the maximum health state of the object.
    #  * MaxHealth will be clamped between 1.0 and Inf.
    #  * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    # Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage.
    # Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
    Damage<override>(Amount:float):void = external {}

    # Damage the `damageable` object by `Args.Amount`. Setting `Amount` to less than 0 will cause no damage.
    Damage<override>(Args:damage_args):void = external {}

    # Signaled when damage is applied to the `damageable` object.
    DamagedEvent<override>():listenable(damage_result) = external {}

    # Enable this object.
    Enable<override>():void = external {}

    # Disable this object.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Fires when a vehicle enters the service station, returns the vehicle that entered.
    VehicleEnteredEvent<public>:listenable(fort_vehicle) = external {}

    # Fires when a vehicle leaves the service station, returns the vehicle that exited.
    VehicleExitedEvent<public>:listenable(fort_vehicle) = external {}

    # Fires on the first tick of a vehicle refueling, returns the refueled vehicle.
    VehicleFuelingBeginEvent<public>:listenable(fort_vehicle) = external {}

    # Fires when a vehicle is at full fuel, returns the refueled vehicle.
    VehicleFuelingEndEvent<public>:listenable(fort_vehicle) = external {}

    # Fires when a vehicle starts repairing, returns the repaired vehicle.
    VehicleRepairBeginEvent<public>:listenable(fort_vehicle) = external {}

    # Fires when a vehicle is at full health, returns the repaired vehicle.
    VehicleRepairEndEvent<public>:listenable(fort_vehicle) = external {}

    # Check if any vehicle is inside the service station.
    IsAnyVehicleInside<public>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `VehicleEnteredEvent` | `VehicleEnteredEvent<public>:listenable(fort_vehicle) = external {}` | 乗り物がサービスステーションに入ったときに発生し、入った乗り物を返す。 |
| `VehicleExitedEvent` | `VehicleExitedEvent<public>:listenable(fort_vehicle) = external {}` | 乗り物がサービスステーションから出たときに発生し、出た乗り物を返す。 |
| `VehicleFuelingBeginEvent` | `VehicleFuelingBeginEvent<public>:listenable(fort_vehicle) = external {}` | 乗り物の給油の最初のティックで発生し、給油された乗り物を返す。 |
| `VehicleFuelingEndEvent` | `VehicleFuelingEndEvent<public>:listenable(fort_vehicle) = external {}` | 乗り物の燃料が満タンになったときに発生し、給油された乗り物を返す。 |
| `VehicleRepairBeginEvent` | `VehicleRepairBeginEvent<public>:listenable(fort_vehicle) = external {}` | 乗り物の修理が始まったときに発生し、修理された乗り物を返す。 |
| `VehicleRepairEndEvent` | `VehicleRepairEndEvent<public>:listenable(fort_vehicle) = external {}` | 乗り物の体力が満タンになったときに発生し、修理された乗り物を返す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `GetHealth` | オブジェクトの体力を返す。値は 0.0 から `GetMaxHealth` の間になる。 |
| [SetHealth](SetHealth.md) | オブジェクトの体力を `Health` に設定する。値は 1.0 から `GetMaxHealth` の範囲に制限される。 |
| `GetMaxHealth` | オブジェクトの最大体力を返す。値は 1.0 から無限大の間になる。 |
| `SetMaxHealth` | オブジェクトの最大体力を設定する。値は 1.0 から無限大の範囲に制限され、現在の体力は新旧の最大体力の比率に応じて増減する。 |
| `Damage` | `damageable` オブジェクトに `Amount` ぶんのダメージを発信元なしで与える。`Amount` が 0 未満ならダメージは発生せず、発信元とダメージ元が分かる場合は `damage_args` を取るオーバーロードを使う。 |
| `DamagedEvent` | `damageable` オブジェクトにダメージが与えられたときに通知されるイベント。`damage_result` を送る。 |
| `Enable` | このオブジェクトを有効にする。 |
| `Disable` | このオブジェクトを無効にする。 |
| `IsEnabled` | オブジェクトが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。 |
| `IsAnyVehicleInside` | サービスステーション内にいずれかの乗り物がいるかを調べる。いれば成功し、いなければ失敗する（`<decides>`）。 |
