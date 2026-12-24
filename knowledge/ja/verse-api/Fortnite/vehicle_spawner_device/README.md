# vehicle_spawner_device

> 要約: 車・バイク・ボートなど、乗り物を出すデバイスに共通の親クラスです。乗った人と降りた人、出た・壊れたことを知らせ、出し直しと運転手の指定ができます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
実際に置いてVerseから参照するのは、`vehicle_spawner_sedan_device`のような車種ごとの型です。どの車種でも、ここにある関数とイベントが同じように使えます。車種だけの機能があるのは、一部の型です。

| 型 | 追加の機能 |
| --- | --- |
| [vehicle_spawner_baller_device](../vehicle_spawner_baller_device/README.md) | エネルギー切れと補給 |
| [vehicle_spawner_armored_transport_device](../vehicle_spawner_armored_transport_device/README.md) | 荷台の金庫 |
| [vehicle_spawner_rocketracing_device](../vehicle_spawner_rocketracing_device/README.md) | 降りる操作を禁止する |
| [vehicle_spawner_drivable_reboot_van_device](../vehicle_spawner_drivable_reboot_van_device/README.md) | 倒れた味方の復帰 |

`@editable`の型に、この親クラスは書けません。`<abstract>`なので、デフォルト値の`vehicle_spawner_device{}`を作れないためです。

## 使い方
ボタンを押すと新しい車が出て、押した人が運転席に座った状態になるガレージです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

garage_device := class(creative_device):

    @editable
    CallButton:button_device = button_device{}

    @editable
    Garage:vehicle_spawner_sedan_device = vehicle_spawner_sedan_device{}

    # 次に出る車に乗せる人
    var NextDriver:?agent = false

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            CallButton.InteractedWithEvent.Subscribe(OnCallPressed)
            Garage.SpawnedEvent.Subscribe(OnCarSpawned)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnCallPressed(Agent:agent):void =
        # 前の人の車が出るまでは、次の人を受け付けない
        if (not NextDriver?):
            set NextDriver = option{Agent}
            Garage.RespawnVehicle()

    OnCarSpawned(Car:fort_vehicle):void =
        Car.SetFuelRemaining(Car.GetFuelCapacity())
        if (Driver := NextDriver?):
            Garage.AssignDriver(Driver)
        set NextDriver = false
```

`RespawnVehicle`は、前の車を壊してから新しい車を出します。乗せるのは`SpawnedEvent`が届いてからにします。届いた`fort_vehicle`がその車なので、燃料を入れたり、別の場所へ移したりもここでできます。

今ある車が欲しいときは、`Vehicle`を読みます。まだ出ていない、壊された後、というときは`false`なので、`if (Car := Garage.Vehicle?):`のように取り出します。

### 乗り降りに反応する
`AgentEntersVehicleEvent`と`AgentExitsVehicleEvent`は、運転手だけでなく、乗った人・降りた人を渡します。運転手かどうかを見分けるなら、`Vehicle`から`GetDrivers()`を呼んで調べます。降ろすのも[fort_vehicle](../fort_vehicle/README.md)の`RemoveAgent`や`RemoveAll`です。

## 動きと注意点
- `VehicleSpawnedEvent`と`VehicleDestroyedEvent`は古い名前です。digestでは非推奨なので、`SpawnedEvent`と`DestroyedEvent`を使います。
- `DestroyedEvent`は誰が壊したかを渡しません。

## 宣言
```verse
# Base class for various specialized vehicle spawners which allow specific vehicle types to be spawned and configured with specialized options.
vehicle_spawner_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when an `agent` enters the vehicle.
    # Sends the `agent` that entered the vehicle.
    AgentEntersVehicleEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the vehicle.
    # Sends the `agent` that exited the vehicle.
    AgentExitsVehicleEvent<public>:listenable(agent) = external {}

    # Signaled when a vehicle is spawned or respawned by this device.
    # Sends the fort_vehicle who was spawned.
    SpawnedEvent<public>:listenable(fort_vehicle) = external {}

    # Signaled when a vehicle is spawned or respawned by this device.
    # Deprecated, use SpawnedEvent instead.
    VehicleSpawnedEvent<public>:listenable(tuple()) = external {}

    # Signaled when a vehicle is destroyed.
    # Deprecated, use DestroyedEvent instead.
    VehicleDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when a vehicle is destroyed.
    DestroyedEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets `agent` as the vehicle's driver.
    AssignDriver<public>(Agent:agent):void = external {}

    # Destroys the vehicle if it exists.
    DestroyVehicle<public>():void = external {}

    # Spawns a new vehicle. The previous vehicle will be destroyed before a new vehicle spawns.
    RespawnVehicle<public>():void = external {}

    # The `fort_vehicle` currently associated with this spawner, if one exists.
    var<private> Vehicle<public>:?fort_vehicle = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentEntersVehicleEvent` | `listenable(agent)` | 人が乗り物に乗ったときに届く。乗った人を渡す。 |
| `AgentExitsVehicleEvent` | `listenable(agent)` | 人が乗り物から降りたときに届く。降りた人を渡す。 |
| `SpawnedEvent` | `listenable(fort_vehicle)` | 乗り物が出たとき、出し直されたときに届く。その`fort_vehicle`を渡す。 |
| `VehicleSpawnedEvent` | `listenable(tuple())` | 非推奨。`SpawnedEvent`を使う。 |
| `VehicleDestroyedEvent` | `listenable(tuple())` | 非推奨。`DestroyedEvent`を使う。 |
| `DestroyedEvent` | `listenable(tuple())` | 乗り物が壊れたときに届く。 |
| `Vehicle` | `?fort_vehicle` | このデバイスが出した、今ある乗り物。無ければ`false`。読むだけ。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `AssignDriver` | 渡した人を運転手にする。 |
| `DestroyVehicle` | 今ある乗り物を壊す。 |
| `RespawnVehicle` | 今ある乗り物を壊してから、新しい乗り物を出す。 |

## 関連
- [fort_vehicle](../fort_vehicle/README.md)
- [vehicle_mod_box_spawner_device](../vehicle_mod_box_spawner_device/README.md)
