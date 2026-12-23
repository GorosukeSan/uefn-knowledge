# nitro_barrel_spawner_device.AllowRespawn

> Summary: Allows the barrel to respawn after it explodes, waiting *RespawnDelay* seconds.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Allows the barrel to respawn after it explodes, waiting *RespawnDelay* seconds.
AllowRespawn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

allowrespawn_example := class(creative_device):
    @editable
    Device:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.AllowRespawn()
```
