# rift_point_volume_device.Disable

> Summary: Disables the device, preventing the Rift Point from being planted.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables the device, preventing the Rift Point from being planted.
Disable<override>():void = external {}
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

disable_example := class(creative_device):
    @editable
    Device:rift_point_volume_device = rift_point_volume_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
