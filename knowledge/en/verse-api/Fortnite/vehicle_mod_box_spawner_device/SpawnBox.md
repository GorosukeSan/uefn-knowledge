# vehicle_mod_box_spawner_device.SpawnBox

> Summary: Spawn a mod box if the device is enabled. If one is already spawned, spawn a new one without triggering `BoxDestroyEvent`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn a mod box if the device is enabled. If one is already spawned, spawn a new one without triggering `BoxDestroyEvent`.
SpawnBox<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `DespawnBox → subscribe to BoxSpawnedEvent and SpawnBox` → `spawnedEvents=1 index=-1 spawned=true spawnCount=3`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

spawnbox_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.BoxSpawnedEvent.Subscribe(OnSpawned)
        Device.SpawnBox()

    OnSpawned(Index:int):void =
        Print("A box appeared, MOD number {Index}")
```
