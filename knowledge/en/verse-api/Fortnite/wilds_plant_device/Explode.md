# wilds_plant_device.Explode

> Summary: Detonates the plant if the device is enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Detonates the plant if the device is enabled.
Explode<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

explode_example := class(creative_device):
    @editable
    Device:wilds_plant_device = wilds_plant_device{}

    OnBegin<override>()<suspends>:void =
        Device.Explode()
```
