# fort_vehicle

> 要約: 車などの乗り物を表す型です。だれが乗っているか、燃料、速さが分かり、乗り降りやテレポートもさせられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Vehicles`

## 使いどころ
乗っている人のキャラクターから、`GetVehicle[]`で取り出します。乗り物に乗っていなければ失敗するので、「車で来た人だけ」の判定にもなります。

## 使い方
次の例は、コースの外に置いたゾーンに車が入ったら、目印の場所へ戻します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

course_out_device := class(creative_device):
    # コースの外を囲むゾーン
    @editable
    OutZone:mutator_zone_device = mutator_zone_device{}

    @editable
    ReturnMarker:creative_prop = creative_prop{}

    var Subscription:?cancelable = false

    OnBegin<override>()<suspends>:void =
        set Subscription = option{OutZone.AgentEntersEvent.Subscribe(OnCourseOut)}

    OnEnd<override>():void =
        if (Active := Subscription?):
            Active.Cancel()

    OnCourseOut(Agent:agent):void =
        Destination := ReturnMarker.GetGlobalTransform()
        if:
            Vehicle := Agent.GetFortCharacter[].GetVehicle[]
            Vehicle.TeleportTo[Destination.Translation, Destination.Rotation]
        then:
            Print("コースに戻した")
```

移すのは、乗っている人ではなく乗り物のほうです。`TeleportTo[]`は移せないと失敗するので、`if`の条件に入れます。

## 動きと注意点
### 乗せる・降ろす
`AddAgent[]`は、空いている席へ座らせます。満席だと失敗し、もう乗っている人に呼んだときも失敗しました（v44.00）。席を選びたいなら[fort_vehicle_seat](../fort_vehicle_seat/README.md)を使います。

`RemoveAgent[]`は、乗っていない人に呼ぶと失敗します。全員降ろすなら`RemoveAll()`です。

### 燃料
燃料を使わない乗り物では、`GetFuelRemaining()`も`GetFuelCapacity()`も`-1.0`です。割合をゲージに出すときは、先に0以上かどうかを見ます。

燃料をゲームに使うなら、先に乗り物スポナーの燃料の設定を確かめてください。デフォルトの設定のまま置いた車では、`SetFuelRemaining`を呼んでも残量は最大のままで、`SetFuelUsageIdle(10.0)`にして人を乗せても減りませんでした（v44.00）。

### 速さの単位
`Speed`はm/秒です。時速で見せるなら3.6を掛けます。

### 乗っている人の一覧
`GetPassengers()`は非推奨です。`GetOccupants()`が`agent`の配列を返すので、必要なら`GetFortCharacter[]`でキャラクターにします。

## 宣言
```verse
# Main API implemented by Fortnite vehicles.
fort_vehicle<native><public> := interface<unique><epic_internal>(positional, healthful, damageable, game_action_causer, showable):
    # Succeeds if this `fort_vehicle` is standing on ground.
    IsOnGround<public>()<transacts><decides>:void

    # Succeeds if this `fort_vehicle` is standing in air.
    IsInAir<public>()<transacts><decides>:void

    # Succeeds if this `fort_vehicle` is standing in water.
    IsInWater<public>()<transacts><decides>:void

    @deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}
    GetPassengers<public>()<transacts>:[]fort_character = external {}

    # Returns an array with all `agent` currently occupying the vehicle.
    GetOccupants<public>()<reads>:[]agent

    # Returns an array with all the current drivers of the vehicle, which is usually a single agent.
    GetDrivers<public>()<reads>:[]agent

    # Returns the fuel state of the vehicle. If the vehicle uses fuel, this value will be between 0.0 and `GetFuelCapacity`. Otherwise, this value will be -1.0.
    GetFuelRemaining<public>()<transacts>:float

    # Returns the maximum fuel capacity of the vehicle. If the vehicle uses fuel, this value will be between 1.0 and Inf. Otherwise, this value will be -1.0.
    GetFuelCapacity<public>()<transacts>:float

    # Sets remaining amount of fuel. Clamped between 0.0 and max fuel capacity.
    SetFuelRemaining<public>(Amount:float)<transacts>:void

    # Teleports the `fort_vehicle` to the specified `Position` and `Rotation`.
    TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4400}
    # Teleports the `fort_vehicle` to the specified `Position` and `Rotation`.
    TeleportTo<public>(Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts><decides>:void

    # The current speed of the vehicle in m/s.
    var<private> Speed<public>:float

    # Amount of fuel used per second while driving.
    var<private> FuelUsageDriving<public>:float

    # Amount of fuel used per second while boosting.
    var<private> FuelUsageBoosting<public>:float

    # Amount of fuel used per second while idle.
    var<private> FuelUsageIdle<public>:float

    # Sets amount of fuel used per second while driving.
    SetFuelUsageDriving<public>(Value:float)<transacts>:void

    # Sets amount of fuel used per second while boosting.
    SetFuelUsageBoosting<public>(Value:float)<transacts>:void

    # Sets amount of fuel used per second while idle.
    SetFuelUsageIdle<public>(Value:float)<transacts>:void

    # The boost state of the vehicle. If the vehicle uses boost, this value will be between 0.0 and `BoostCapacity`. Otherwise, this value will be false.
    var<private> BoostRemaining<public>:?float

    # The maximum boost capacity of the vehicle. If the vehicle uses boost, this value will be between 1.0 and Inf. Otherwise, this value will be false.
    var<private> BoostCapacity<public>:?float

    # Removes the specified agent from the vehicle. Fails if the agent is not in the vehicle.
    RemoveAgent<public>(InAgent:agent)<transacts><decides>:void

    # Removes all occupying agents from the vehicle.
    RemoveAll<public>()<transacts>:void

    # Attempts to add the agent to the `fort_vehicle`. If there are no empty seats, or the agent cannot otherwise be placed in the vehicle, the operation fails.
    AddAgent<public>(InAgent:agent)<transacts><decides>:void

    # Returns an array of all `fort_vehicle_seat`s in the `fort_vehicle`.
    GetSeats<public>()<reads>:[]fort_vehicle_seat
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Speed` | `float` | 今の速さ（m/秒） |
| `FuelUsageDriving` | `float` | 走っている間に1秒で減る燃料 |
| `FuelUsageBoosting` | `float` | ブースト中に1秒で減る燃料 |
| `FuelUsageIdle` | `float` | 止まっている間に1秒で減る燃料 |
| `BoostRemaining` | `?float` | ブーストの残り。ブーストの無い乗り物では`false` |
| `BoostCapacity` | `?float` | ブーストの最大量。ブーストの無い乗り物では`false` |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetVehicle`（拡張） | キャラクターが乗っている乗り物を返す。乗っていなければ失敗する |
| `GetOccupants` | 乗っている全員を返す |
| `GetDrivers` | 運転している人を返す。ふつうは1人 |
| `GetSeats` | 席の一覧を返す |
| `AddAgent` | 空いている席に座らせる |
| `RemoveAgent` | 1人を降ろす |
| `RemoveAll` | 全員を降ろす |
| `TeleportTo` | 位置と回転を渡して移す。移せなければ失敗する |
| `IsOnGround` | 地面にいれば成功する |
| `IsInAir` | 空中にいれば成功する |
| `IsInWater` | 水中にいれば成功する |
| `GetFuelRemaining` | 燃料の残りを返す |
| `GetFuelCapacity` | 燃料の最大量を返す |
| `SetFuelRemaining` | 燃料の残りを変える。0から最大量の間に収まる |
| `SetFuelUsageDriving` | 走っている間に減る量を変える |
| `SetFuelUsageBoosting` | ブースト中に減る量を変える |
| `SetFuelUsageIdle` | 止まっている間に減る量を変える |
| `GetPassengers` | 非推奨。`GetOccupants`を使う |

## 関連
- [fort_vehicle_seat](../fort_vehicle_seat/README.md)
- [vehicle_spawner_device](../vehicle_spawner_device/README.md)
- [fuel_pump_device](../fuel_pump_device/README.md)
- [fort_character](../fort_character/README.md)
