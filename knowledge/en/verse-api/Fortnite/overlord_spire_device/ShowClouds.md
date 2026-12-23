# overlord_spire_device.ShowClouds

> Summary: Fades in the preview clouds above where the Spire spawns.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Fades in the preview clouds above where the Spire spawns.
ShowClouds<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `ShowClouds` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

showclouds_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.ShowClouds()
```
