# vehicle_spawner_device.DestroyVehicle

> Summary: Destroys the vehicle if it exists.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the vehicle if it exists.
DestroyVehicle<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroyvehicle_example := class(creative_device):
    @editable
    Device:vehicle_spawner_sedan_device = vehicle_spawner_sedan_device{}

    OnBegin<override>()<suspends>:void =
        Device.DestroyVehicle()
```
