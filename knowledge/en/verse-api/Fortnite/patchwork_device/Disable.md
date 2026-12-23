# patchwork_device.Disable

> Summary: Disables this device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/Patchwork`

## Declaration
```verse
# Disables this device.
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
using { /Fortnite.com/Devices/Patchwork }

disable_example := class(creative_device):
    @editable
    Device:patchwork_device = patchwork_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
