# vehicle_spawner_device

> Summary: Base class for various specialized vehicle spawners which allow specific vehicle types to be spawned and configured with specialized options.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AgentEntersVehicleEvent` | `AgentEntersVehicleEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters the vehicle. Sends the `agent` that entered the vehicle. |
| `AgentExitsVehicleEvent` | `AgentExitsVehicleEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits the vehicle. Sends the `agent` that exited the vehicle. |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(fort_vehicle) = external {}` | Signaled when a vehicle is spawned or respawned by this device. Sends the fort_vehicle who was spawned. |
| `VehicleSpawnedEvent` | `VehicleSpawnedEvent<public>:listenable(tuple()) = external {}` | Signaled when a vehicle is spawned or respawned by this device. Deprecated, use SpawnedEvent instead. |
| `VehicleDestroyedEvent` | `VehicleDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when a vehicle is destroyed. Deprecated, use DestroyedEvent instead. |
| `DestroyedEvent` | `DestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when a vehicle is destroyed. |
| `Vehicle` | `var<private> Vehicle<public>:?fort_vehicle = external {}` | The `fort_vehicle` currently associated with this spawner, if one exists. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [AssignDriver](AssignDriver.md) | Sets `agent` as the vehicle's driver. |
| [DestroyVehicle](DestroyVehicle.md) | Destroys the vehicle if it exists. |
| [RespawnVehicle](RespawnVehicle.md) | Spawns a new vehicle. The previous vehicle will be destroyed before a new vehicle spawns. |

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Because of `<epic_internal>`, it cannot be inherited or used directly from user code.
