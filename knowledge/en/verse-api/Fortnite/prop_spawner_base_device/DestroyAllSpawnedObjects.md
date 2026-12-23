# prop_spawner_base_device.DestroyAllSpawnedObjects

> Summary: Destroys all props spawned from this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys all props spawned from this device.
DestroyAllSpawnedObjects<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroyallspawnedobjects_example := class(creative_device):
    @editable
    Device:physics_boulder_device = physics_boulder_device{}

    OnBegin<override>()<suspends>:void =
        Device.DestroyAllSpawnedObjects()
```
