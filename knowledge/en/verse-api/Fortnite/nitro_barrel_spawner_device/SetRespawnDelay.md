# nitro_barrel_spawner_device.SetRespawnDelay

> Summary: Sets the delay time to respawn the barrel, clamped between `0.0` and `1000.0` seconds.This will override the delay timer if set during the delay countdown.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the delay time to respawn the barrel, clamped between `0.0` and `1000.0` seconds.This will override the delay timer if set during the delay countdown.
SetRespawnDelay<public>(RespawnDelay:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- The value is clamped to the range `0.0` to `1000.0` seconds.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setrespawndelay_example := class(creative_device):
    @editable
    Device:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetRespawnDelay(10.0)
        Device.AllowRespawn()
```
