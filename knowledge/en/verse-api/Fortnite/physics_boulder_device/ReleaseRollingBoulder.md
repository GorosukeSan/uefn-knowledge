# physics_boulder_device.ReleaseRollingBoulder

> Summary: Releases the boulder sitting on the base, if there is one.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Releases the boulder sitting on the base, if there is one.
ReleaseRollingBoulder<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

releaserollingboulder_example := class(creative_device):
    @editable
    Device:physics_boulder_device = physics_boulder_device{}

    OnBegin<override>()<suspends>:void =
        Device.ReleaseRollingBoulder()
```
