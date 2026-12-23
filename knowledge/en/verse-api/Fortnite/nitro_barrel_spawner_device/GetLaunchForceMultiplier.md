# nitro_barrel_spawner_device.GetLaunchForceMultiplier

> Summary: Returns the force multiplier to launch the barrel.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the force multiplier to launch the barrel.
GetLaunchForceMultiplier<public>():float = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getlaunchforcemultiplier_example := class(creative_device):
    @editable
    Device:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Print("打ち上げ倍率 {Device.GetLaunchForceMultiplier()}")
```
