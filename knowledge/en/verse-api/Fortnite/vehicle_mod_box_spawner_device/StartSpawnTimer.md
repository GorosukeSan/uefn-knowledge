# vehicle_mod_box_spawner_device.StartSpawnTimer

> Summary: Despawn the box if necessary without triggering `BoxDestroyEvent`, then start the spawn timer. The device must be enabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Despawn the box if necessary without triggering `BoxDestroyEvent`, then start the spawn timer. The device must be enabled.
StartSpawnTimer<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DespawnBox → set the timer to 2 seconds and StartSpawnTimer → after 0.5 seconds and after 2.5 seconds` → `remainingAfter0.5s=1.499095 spawnedAt0.5s=false spawnedAt2.5s=true`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

startspawntimer_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.DespawnBox()
        Device.SetInitialSpawnTimer(2.0)
        Device.StartSpawnTimer()
```
