# roly_poly_spawner_device.Dismiss

> Summary: Dismiss the active Roly Poly if present. If 'AutomaticRespawn' is true, a respawn timer for 'RespawnDelay' seconds will be created.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Dismiss the active Roly Poly if present.
# If 'AutomaticRespawn' is true, a respawn timer for 'RespawnDelay' seconds will be created.
Dismiss<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

dismiss_example := class(creative_device):
    @editable
    Device:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Dismiss()
```
