# service_station_device

> 要約: 乗り入れた乗り物に、給油と修理を自動で行う整備所です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
レースのピットや、乗り物で戦うゲームの補給地点に使います。燃料だけを限られた量で渡したいなら[fuel_pump_device](../fuel_pump_device/README.md)です。こちらは、乗り入れるだけで給油と修理が始まる一方、残りの燃料を扱う関数はありません。

## 使い方
次の例は、修理が終わったことを乗っている人に知らせます。整備が済んだのに気付かず止まったままになるのを防げます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

pit_notice_device := class(creative_device):

    @editable
    Station:service_station_device = service_station_device{}

    @editable
    ReadyMessage:hud_message_device = hud_message_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            Vehicle := Station.VehicleRepairEndEvent.Await()
            for (Occupant : Vehicle.GetOccupants()):
                ReadyMessage.Show(Occupant)
```

イベントが渡すのは[fort_vehicle](../fort_vehicle/README.md)で、人ではありません。知らせる相手は`GetOccupants()`で調べます。運転手だけでなく、同乗者も入ります。

給油と修理は別々に終わります。両方が済んでから知らせたい場合は、`VehicleFuelingEndEvent`も受けて、乗り物ごとに2つの完了を記録します。

### 壊せる整備所にする
整備所には体力があり、相手の補給を断つ目標にできます。壊すには、`SetHealth`ではなく`Damage`を使います。`SetHealth`の下限は1なので、0にはできないためです。

```verse
# 一度に残りの体力をすべて減らして壊す
Station.Damage(Station.GetHealth())
```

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `VehicleEnteredEvent` | `listenable(fort_vehicle)` | 入ってきた乗り物を渡す。 |
| `VehicleExitedEvent` | `listenable(fort_vehicle)` | 出ていった乗り物を渡す。 |
| `VehicleFuelingBeginEvent` | `listenable(fort_vehicle)` | 給油が始まった乗り物を渡す。 |
| `VehicleFuelingEndEvent` | `listenable(fort_vehicle)` | 燃料が満タンになった乗り物を渡す。 |
| `VehicleRepairBeginEvent` | `listenable(fort_vehicle)` | 修理が始まった乗り物を渡す。 |
| `VehicleRepairEndEvent` | `listenable(fort_vehicle)` | 体力が満タンになった乗り物を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetHealth` | 整備所の今の体力を返す。 |
| `SetHealth` | 整備所の今の体力を決める（1〜最大値）。 |
| `GetMaxHealth` | 整備所の体力の最大値を返す。 |
| `SetMaxHealth` | 整備所の体力の最大値を決める。今の体力も同じ比率で変わる。 |
| `Damage` | 整備所にダメージを与える。与えた人も伝えるなら`damage_args`を渡す。 |
| `DamagedEvent` | 整備所がダメージを受けたときに[damage_result](../damage_result/README.md)を渡す。 |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `IsEnabled` | 有効なら成功する。 |
| `IsAnyVehicleInside` | 中に乗り物がいれば成功する。 |
