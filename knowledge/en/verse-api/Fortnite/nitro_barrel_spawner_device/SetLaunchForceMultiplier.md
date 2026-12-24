# nitro_barrel_spawner_device.SetLaunchForceMultiplier

> Summary: Sets the multiplier applied to the force used when launching.This is clamped between `0.25` and `2.0`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the multiplier applied to the force used when launching.This is clamped between `0.25` and `2.0`.
SetLaunchForceMultiplier<public>(LaunchForceMultiplier:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- The value is clamped to the range `0.25` to `2.0`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setlaunchforcemultiplier_example := class(creative_device):
    @editable
    Device:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # The multiplier is clamped to the range of 0.25 to 2.0.
        Device.SetLaunchForceMultiplier(1.5)
```
