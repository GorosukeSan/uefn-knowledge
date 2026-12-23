# vehicle_spawner_device.RespawnVehicle

> Summary: Spawns a new vehicle. The previous vehicle will be destroyed before a new vehicle spawns.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns a new vehicle. The previous vehicle will be destroyed before a new vehicle spawns.
RespawnVehicle<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

respawnvehicle_example := class(creative_device):
    @editable
    Device:vehicle_spawner_sedan_device = vehicle_spawner_sedan_device{}

    OnBegin<override>()<suspends>:void =
        # 以前の乗り物を壊して新しい乗り物を出す。
        Device.RespawnVehicle()
```
