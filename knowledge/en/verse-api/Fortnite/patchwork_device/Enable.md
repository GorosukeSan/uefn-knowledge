# patchwork_device.Enable

> Summary: Enables this device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/Patchwork`

## Declaration
```verse
# Enables this device.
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
using { /Fortnite.com/Devices/Patchwork }

enable_example := class(creative_device):
    @editable
    Device:patchwork_device = patchwork_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
