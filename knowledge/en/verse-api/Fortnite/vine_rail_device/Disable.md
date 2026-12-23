# vine_rail_device.Disable

> Summary: Disables this device, preventing players from grinding on the vines.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device, preventing players from grinding on the vines.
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
    Device:vine_rail_device = vine_rail_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
