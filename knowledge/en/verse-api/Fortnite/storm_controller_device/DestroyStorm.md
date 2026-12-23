# storm_controller_device.DestroyStorm

> Summary: Destroys the storm.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the storm.
DestroyStorm<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

destroystorm_example := class(creative_device):
    @editable
    Device:basic_storm_controller_device = basic_storm_controller_device{}

    OnBegin<override>()<suspends>:void =
        Device.DestroyStorm()
```
