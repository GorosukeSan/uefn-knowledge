# storm_controller_device.GenerateStorm

> Summary: Generates the storm. *Generate Storm On Game Start* must be set to *No* if you choose to use `GenerateStorm`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Generates the storm. *Generate Storm On Game Start* must be set to *No* if you choose to use `GenerateStorm`.
GenerateStorm<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- When using `GenerateStorm`, *Generate Storm On Game Start* must be set to *No*.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

generatestorm_example := class(creative_device):
    @editable
    Device:basic_storm_controller_device = basic_storm_controller_device{}

    OnBegin<override>()<suspends>:void =
        # Set Generate Storm On Game Start to No beforehand.
        Device.GenerateStorm()
```
