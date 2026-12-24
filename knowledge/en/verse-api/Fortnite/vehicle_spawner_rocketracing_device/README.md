# vehicle_spawner_rocketracing_device

> Summary: Spawns a Rocket Racing vehicle. Respawning and the enter/exit events work as described for [vehicle_spawner_device](../vehicle_spawner_device/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## How to use it
`AllowVehicleExitInput` is the setting only this type has. Set it to `false` and the exit button no longer gets a player out of the car, which helps when racers should not abandon their car mid-race.

```verse
# At the start
set RaceCar.AllowVehicleExitInput = false

# At the finish line
set RaceCar.AllowVehicleExitInput = true
```

It only blocks the player's own exit input. The default is `true`.

## Declaration
```verse
# Specialized `vehicle_spawner_device` that allows a Rocket Racing Vehicle to be configured and spawned.
vehicle_spawner_rocketracing_device<public> := class<concrete><final>(vehicle_spawner_device):
    # Whether players can manually exit the vehicle. If `false`, the normal exit input will not remove a player from the vehicle. `true` by default.
    var AllowVehicleExitInput<public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AllowVehicleExitInput` | `var logic` | Whether players can manually exit the vehicle. `true` by default. |
