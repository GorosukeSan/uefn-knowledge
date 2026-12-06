# fort_vehicle

> 要約: Fortnite の乗り物が実装する主要な API。`positional`・`healthful`・`damageable` などを継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Main API implemented by Fortnite vehicles.
fort_vehicle<native><public> := interface<unique><epic_internal>(positional, healthful, damageable, game_action_causer, showable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Speed` | `var<private> Speed<public>:float` | The current speed of the vehicle in m/s. |
| `FuelUsageDriving` | `var<private> FuelUsageDriving<public>:float` | Amount of fuel used per second while driving. |
| `FuelUsageBoosting` | `var<private> FuelUsageBoosting<public>:float` | Amount of fuel used per second while boosting. |
| `FuelUsageIdle` | `var<private> FuelUsageIdle<public>:float` | Amount of fuel used per second while idle. |
| `BoostRemaining` | `var<private> BoostRemaining<public>:?float` | The boost state of the vehicle. If the vehicle uses boost, this value will be between 0.0 and `BoostCapacity`. Otherwise, this value will be false. |
| `BoostCapacity` | `var<private> BoostCapacity<public>:?float` | The maximum boost capacity of the vehicle. If the vehicle uses boost, this value will be between 1.0 and Inf. Otherwise, this value will be false. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsOnGround](IsOnGround.md) | Succeeds if this `fort_vehicle` is standing on ground. |
| [IsInAir](IsInAir.md) | Succeeds if this `fort_vehicle` is standing in air. |
| [IsInWater](IsInWater.md) | Succeeds if this `fort_vehicle` is standing in water. |
| [GetPassengers](GetPassengers.md) |  |
| [GetOccupants](GetOccupants.md) | Returns an array with all `agent` currently occupying the vehicle. |
| [GetDrivers](GetDrivers.md) | Returns an array with all the current drivers of the vehicle, which is usually a single agent. |
| [GetFuelRemaining](GetFuelRemaining.md) | Returns the fuel state of the vehicle. If the vehicle uses fuel, this value will be between 0.0 and `GetFuelCapacity`. O |
| [GetFuelCapacity](GetFuelCapacity.md) | Returns the maximum fuel capacity of the vehicle. If the vehicle uses fuel, this value will be between 1.0 and Inf. Othe |
| [SetFuelRemaining](SetFuelRemaining.md) | Sets remaining amount of fuel. Clamped between 0.0 and max fuel capacity. |
| [TeleportTo](TeleportTo.md) | Teleports the `fort_vehicle` to the specified `Position` and `Rotation`. |
| [SetFuelUsageDriving](SetFuelUsageDriving.md) | Sets amount of fuel used per second while driving. |
| [SetFuelUsageBoosting](SetFuelUsageBoosting.md) | Sets amount of fuel used per second while boosting. |
| [SetFuelUsageIdle](SetFuelUsageIdle.md) | Sets amount of fuel used per second while idle. |
| [RemoveAgent](RemoveAgent.md) | Removes the specified agent from the vehicle. Fails if the agent is not in the vehicle. |
| [RemoveAll](RemoveAll.md) | Removes all occupying agents from the vehicle. |
| [AddAgent](AddAgent.md) | Attempts to add the agent to the `fort_vehicle`. If there are no empty seats, or the agent cannot otherwise be placed in |
| [GetSeats](GetSeats.md) | Returns an array of all `fort_vehicle_seat`s in the `fort_vehicle`. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
