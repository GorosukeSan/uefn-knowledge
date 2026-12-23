# fort_vehicle

> Summary: Main API implemented by Fortnite vehicles.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`

## Declaration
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

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Speed` | `var<private> Speed<public>:float` | The current speed of the vehicle in m/s. |
| `FuelUsageDriving` | `var<private> FuelUsageDriving<public>:float` | Amount of fuel used per second while driving. |
| `FuelUsageBoosting` | `var<private> FuelUsageBoosting<public>:float` | Amount of fuel used per second while boosting. |
| `FuelUsageIdle` | `var<private> FuelUsageIdle<public>:float` | Amount of fuel used per second while idle. |
| `BoostRemaining` | `var<private> BoostRemaining<public>:?float` | The boost state of the vehicle. If the vehicle uses boost, this value will be between 0.0 and `BoostCapacity`. Otherwise, this value will be false. |
| `BoostCapacity` | `var<private> BoostCapacity<public>:?float` | The maximum boost capacity of the vehicle. If the vehicle uses boost, this value will be between 1.0 and Inf. Otherwise, this value will be false. |

## Functions
| Function | Description (digest) |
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

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
