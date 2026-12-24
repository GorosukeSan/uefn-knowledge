# service_station_device

> Summary: A station that automatically refuels and repairs vehicles that drive in.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for the pit of a race or a supply point in vehicle combat. To hand out a limited amount of fuel, use [fuel_pump_device](../fuel_pump_device/README.md). This one refuels and repairs just by driving in, but it has no functions for a remaining fuel amount.

## How to use it
This example tells everyone in the vehicle that repairs are done, so they do not keep waiting.

(type-checked, v44.10)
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

The events send a [fort_vehicle](../fort_vehicle/README.md), not a person. `GetOccupants()` returns the people to notify, passengers included.

Fueling and repair finish separately. To notify only when both are done, also handle `VehicleFuelingEndEvent` and record the two for each vehicle.

### A station that can be destroyed
The station has health, so it can be a target for cutting off supplies. Use `Damage`, not `SetHealth`, to destroy it. `SetHealth` has a minimum of 1 and never reaches 0.

```verse
# Remove all of its remaining health at once
Station.Damage(Station.GetHealth())
```

## Declaration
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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `VehicleEnteredEvent` | `listenable(fort_vehicle)` | Sends the vehicle that entered. |
| `VehicleExitedEvent` | `listenable(fort_vehicle)` | Sends the vehicle that left. |
| `VehicleFuelingBeginEvent` | `listenable(fort_vehicle)` | Sends the vehicle that started refueling. |
| `VehicleFuelingEndEvent` | `listenable(fort_vehicle)` | Sends the vehicle whose fuel is full. |
| `VehicleRepairBeginEvent` | `listenable(fort_vehicle)` | Sends the vehicle that started repairing. |
| `VehicleRepairEndEvent` | `listenable(fort_vehicle)` | Sends the vehicle whose health is full. |

## Functions
| Function | Description |
| --- | --- |
| `GetHealth` | Returns the station's current health. |
| `SetHealth` | Sets the station's current health (1 to the maximum). |
| `GetMaxHealth` | Returns the station's maximum health. |
| `SetMaxHealth` | Sets the station's maximum health and scales the current health. |
| `Damage` | Damages the station. Pass `damage_args` to include who did it. |
| `DamagedEvent` | Sends a [damage_result](../damage_result/README.md) when the station is damaged. |
| `Enable` | Enables the station. |
| `Disable` | Disables the station. |
| `IsEnabled` | Succeeds if it is enabled. |
| `IsAnyVehicleInside` | Succeeds if any vehicle is inside. |
