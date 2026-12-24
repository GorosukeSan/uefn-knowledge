# vehicle_spawner_device

> Summary: The parent class shared by every device that spawns a vehicle, from cars and bikes to boats. It reports who gets in and out and when the vehicle spawns or is destroyed, and it can respawn the vehicle and assign a driver.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
What you place and reference from Verse is the type for a specific vehicle, such as `vehicle_spawner_sedan_device`. The functions and events here work the same way on all of them. A few types add something of their own.

| Type | What it adds |
| --- | --- |
| [vehicle_spawner_baller_device](../vehicle_spawner_baller_device/README.md) | Running out of energy and refilling it |
| [vehicle_spawner_armored_transport_device](../vehicle_spawner_armored_transport_device/README.md) | The vault it carries |
| [vehicle_spawner_rocketracing_device](../vehicle_spawner_rocketracing_device/README.md) | Preventing players from getting out |
| [vehicle_spawner_drivable_reboot_van_device](../vehicle_spawner_drivable_reboot_van_device/README.md) | Bringing back teammates |

You cannot use this parent class as the type of an `@editable` field. It is `<abstract>`, so the default value `vehicle_spawner_device{}` cannot be created.

## How to use it
In this garage, pressing a button spawns a new car with the player who pressed it already in the driver's seat.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

garage_device := class(creative_device):

    @editable
    CallButton:button_device = button_device{}

    @editable
    Garage:vehicle_spawner_sedan_device = vehicle_spawner_sedan_device{}

    # The player to seat in the next car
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
        # Ignore other presses until the previous player's car has spawned
        if (not NextDriver?):
            set NextDriver = option{Agent}
            Garage.RespawnVehicle()

    OnCarSpawned(Car:fort_vehicle):void =
        Car.SetFuelRemaining(Car.GetFuelCapacity())
        if (Driver := NextDriver?):
            Garage.AssignDriver(Driver)
        set NextDriver = false
```

`RespawnVehicle` destroys the previous car before spawning a new one. Seat the player after `SpawnedEvent` arrives. The `fort_vehicle` it sends is that car, so this is also the place to fill the tank or move it somewhere else.

To get the current car, read `Vehicle`. It is `false` before the first spawn and after the car is destroyed, so unwrap it as in `if (Car := Garage.Vehicle?):`.

### Reacting to players getting in and out
`AgentEntersVehicleEvent` and `AgentExitsVehicleEvent` send anyone who gets in or out, not only the driver. To check for the driver, call `GetDrivers()` on `Vehicle`. Removing players is also done on [fort_vehicle](../fort_vehicle/README.md), with `RemoveAgent` or `RemoveAll`.

## Behavior and notes
- `VehicleSpawnedEvent` and `VehicleDestroyedEvent` are old names. The digest marks them as deprecated, so use `SpawnedEvent` and `DestroyedEvent`.
- `DestroyedEvent` does not say who destroyed the vehicle.

## Declaration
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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentEntersVehicleEvent` | `listenable(agent)` | Signaled when an `agent` enters the vehicle. Sends the `agent` that entered the vehicle. |
| `AgentExitsVehicleEvent` | `listenable(agent)` | Signaled when an `agent` exits the vehicle. Sends the `agent` that exited the vehicle. |
| `SpawnedEvent` | `listenable(fort_vehicle)` | Signaled when a vehicle is spawned or respawned by this device. Sends the `fort_vehicle` that was spawned. |
| `VehicleSpawnedEvent` | `listenable(tuple())` | Deprecated, use `SpawnedEvent` instead. |
| `VehicleDestroyedEvent` | `listenable(tuple())` | Deprecated, use `DestroyedEvent` instead. |
| `DestroyedEvent` | `listenable(tuple())` | Signaled when a vehicle is destroyed. |
| `Vehicle` | `?fort_vehicle` | The `fort_vehicle` currently associated with this spawner, if one exists. Read-only. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `AssignDriver` | Sets `Agent` as the vehicle's driver. |
| `DestroyVehicle` | Destroys the vehicle if it exists. |
| `RespawnVehicle` | Spawns a new vehicle. The previous vehicle is destroyed first. |

## Related
- [fort_vehicle](../fort_vehicle/README.md)
- [vehicle_mod_box_spawner_device](../vehicle_mod_box_spawner_device/README.md)
