# vehicle_spawner_baller_device.RefillEnergy

> Summary: Refills the vehicle's energy.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Refills the vehicle's energy.
RefillEnergy<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

refillenergy_example := class(creative_device):
    @editable
    Device:vehicle_spawner_baller_device = vehicle_spawner_baller_device{}

    OnBegin<override>()<suspends>:void =
        Device.RefillEnergy()
```
