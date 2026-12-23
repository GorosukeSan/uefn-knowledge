# rift_point_volume_device.Enable

> Summary: Enables the device, allowing the Rift Point to be planted.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables the device, allowing the Rift Point to be planted.
Enable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:rift_point_volume_device = rift_point_volume_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
