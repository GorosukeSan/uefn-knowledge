# nitro_barrel_spawner_device.Enable

> Summary: Enables and shows the barrel.Enabling the device when it's disabled will spawn a new barrel.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables and shows the barrel.Enabling the device when it's disabled will spawn a new barrel.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
