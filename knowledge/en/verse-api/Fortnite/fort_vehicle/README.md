# fort_vehicle

> Summary: A vehicle such as a car. It tells you who is riding, how much fuel is left and how fast it goes, and lets you seat, remove or teleport.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Vehicles`

## When to use it
Get it from a rider's character with `GetVehicle[]`. It fails for anyone not in a vehicle, so it also works as a check for "arrived by car".

## How to use it
This sends a car back to a marker when it enters a zone placed outside the course.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

course_out_device := class(creative_device):
    # Zone that covers the area outside the course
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
            Print("Back on the course")
```

Teleport the vehicle, not the player in it. `TeleportTo[]` fails when it cannot move there, so call it in the `if` condition.

## Behavior and notes
### Seating and removing
`AddAgent[]` puts the agent in a free seat. It fails when the vehicle is full, and it also failed for an agent who was already in it (v44.00). To choose the seat, use [fort_vehicle_seat](../fort_vehicle_seat/README.md).

`RemoveAgent[]` fails for someone who is not in the vehicle. `RemoveAll()` empties it.

### Fuel
For a vehicle that does not use fuel, both `GetFuelRemaining()` and `GetFuelCapacity()` return `-1.0`. Check for zero or more before you show a gauge.

If fuel matters in your game, check the fuel settings on the vehicle spawner first. On a car from a spawner left at its default settings, `SetFuelRemaining` left the tank full, and `SetFuelUsageIdle(10.0)` used no fuel even with someone inside (v44.00).

### Unit of speed
`Speed` is in meters per second. Multiply by 3.6 for km/h.

### Listing the riders
`GetPassengers()` is deprecated. `GetOccupants()` returns an array of `agent`; use `GetFortCharacter[]` if you need the characters.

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
| Field | Type | Description |
| --- | --- | --- |
| `Speed` | `float` | Current speed in m/s |
| `FuelUsageDriving` | `float` | Fuel used per second while driving |
| `FuelUsageBoosting` | `float` | Fuel used per second while boosting |
| `FuelUsageIdle` | `float` | Fuel used per second while idle |
| `BoostRemaining` | `?float` | Boost left. `false` if the vehicle has no boost |
| `BoostCapacity` | `?float` | Maximum boost. `false` if the vehicle has no boost |

## Functions
| Function | Description |
| --- | --- |
| `GetVehicle` (extension) | Returns the vehicle a character is in. Fails if there is none |
| `GetOccupants` | Returns everyone in the vehicle |
| `GetDrivers` | Returns the drivers, usually one |
| `GetSeats` | Returns the seats |
| `AddAgent` | Puts an agent in a free seat |
| `RemoveAgent` | Removes one agent |
| `RemoveAll` | Removes everyone |
| `TeleportTo` | Moves the vehicle to a position and rotation. Fails if it cannot |
| `IsOnGround` | Succeeds while on the ground |
| `IsInAir` | Succeeds while in the air |
| `IsInWater` | Succeeds while in water |
| `GetFuelRemaining` | Returns the fuel left |
| `GetFuelCapacity` | Returns the maximum fuel |
| `SetFuelRemaining` | Sets the fuel left, kept between 0 and the maximum |
| `SetFuelUsageDriving` | Sets the fuel used while driving |
| `SetFuelUsageBoosting` | Sets the fuel used while boosting |
| `SetFuelUsageIdle` | Sets the fuel used while idle |
| `GetPassengers` | Deprecated. Use `GetOccupants` |

## Related
- [fort_vehicle_seat](../fort_vehicle_seat/README.md)
- [vehicle_spawner_device](../vehicle_spawner_device/README.md)
- [fuel_pump_device](../fuel_pump_device/README.md)
- [fort_character](../fort_character/README.md)
