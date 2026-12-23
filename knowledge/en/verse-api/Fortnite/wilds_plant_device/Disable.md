# wilds_plant_device.Disable

> Summary: Disables the device to prevent interaction and growth.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables the device to prevent interaction and growth.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:wilds_plant_device = wilds_plant_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
