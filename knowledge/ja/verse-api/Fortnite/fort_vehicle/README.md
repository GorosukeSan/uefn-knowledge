# fort_vehicle

> 要約: Fortnite の乗り物が実装する主要な API。`positional`・`healthful`・`damageable` などを継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Vehicles`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Speed` | `var<private> Speed<public>:float` | 乗り物の現在の速さ（m/s）。 |
| `FuelUsageDriving` | `var<private> FuelUsageDriving<public>:float` | 運転中に毎秒使う燃料の量。 |
| `FuelUsageBoosting` | `var<private> FuelUsageBoosting<public>:float` | ブースト中に毎秒使う燃料の量。 |
| `FuelUsageIdle` | `var<private> FuelUsageIdle<public>:float` | 待機中に毎秒使う燃料の量。 |
| `BoostRemaining` | `var<private> BoostRemaining<public>:?float` | 乗り物のブーストの状態。ブーストを使う乗り物では、0.0から`BoostCapacity`までの値になる。それ以外の場合、この値はfalseになる。 |
| `BoostCapacity` | `var<private> BoostCapacity<public>:?float` | 乗り物のブーストの最大容量。ブーストを使う乗り物では、1.0からInfまでの値になる。それ以外の場合、この値はfalseになる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsOnGround](IsOnGround.md) | `fort_vehicle`が地面の上にあれば成功する（`<decides>`）。 |
| [IsInAir](IsInAir.md) | `fort_vehicle`が空中にあれば成功する（`<decides>`）。 |
| [IsInWater](IsInWater.md) | `fort_vehicle`が水上・水中にあれば成功する（`<decides>`）。 |
| [GetPassengers](GetPassengers.md) |  |
| [GetOccupants](GetOccupants.md) | 乗り物に乗っているすべての`agent`を配列で返す。 |
| [GetDrivers](GetDrivers.md) | 乗り物の現在の運転手を`[]agent`で返す。通常は1人。 |
| [GetFuelRemaining](GetFuelRemaining.md) | 乗り物の残り燃料を返す。燃料を使う場合は0.0から`GetFuelCapacity`の間、使わない場合は-1.0。 |
| [GetFuelCapacity](GetFuelCapacity.md) | 乗り物の最大燃料容量を返す。燃料を使う場合は1.0からInf、使わない場合は-1.0。 |
| [SetFuelRemaining](SetFuelRemaining.md) | 残り燃料を設定する。0.0から最大燃料容量の範囲に収められる。 |
| [TeleportTo](TeleportTo.md) | `fort_vehicle`を指定した`Position`と`Rotation`へテレポートする。失敗することがある（`<decides>`）。 |
| [SetFuelUsageDriving](SetFuelUsageDriving.md) | 運転中に1秒あたり消費する燃料の量を設定する。 |
| [SetFuelUsageBoosting](SetFuelUsageBoosting.md) | ブースト中に1秒あたり消費する燃料の量を設定する。 |
| [SetFuelUsageIdle](SetFuelUsageIdle.md) | アイドル中に1秒あたり消費する燃料の量を設定する。 |
| [RemoveAgent](RemoveAgent.md) | 指定した`agent`を乗り物から降ろす。その`agent`が乗っていない場合は失敗する（`<decides>`）。 |
| [RemoveAll](RemoveAll.md) | 乗り物に乗っているすべての`agent`を降ろす。 |
| [AddAgent](AddAgent.md) | `InAgent`を`fort_vehicle`に乗せようとする。空席がない場合など乗せられないときは失敗する（`<decides>`）。 |
| [GetSeats](GetSeats.md) | `fort_vehicle`のすべての`fort_vehicle_seat`を配列で返す。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
