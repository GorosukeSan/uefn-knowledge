# vehicle_mod_box_spawner_device.Disable

> Summary: Disable the device and clear any active spawn timer. While disabled, it will be hidden and vehicle mod boxes will not spawn.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disable the device and clear any active spawn timer. While disabled, it will be hidden and vehicle mod boxes will not spawn.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → IsEnabled, DespawnBox → SpawnBox while still disabled` → `enabledAfterDisable=false spawnWhileDisabled=(spawnedEvents=0 index=-99 spawned=true)`
- Partially verified (v44.00, in the editor): `Disable a box that is out, remove it, SpawnModBoxByIndex(1), and check BoxSpawnedEvent and IsSpawned` → `spawnedBeforeDisable=true spawnedAfterDisable=true | disabled SpawnModBoxByIndex(1): events=0 spawned=true`
- Partially verified (v44.00, in the editor): `GetSpawnCount while disabled, and BoxSpawnedEvent when respawning after Enable (control)` → `disabled: spawnCount=3->3 spawned=true | afterEnable respawn=[spawnedEvents=1 index=-1] spawnCount=4`
<!-- CHK:BEGIN -->

## Notes
- With Disable alone, IsSpawned stayed true for boxes that were already out.
- While disabled, GetSpawnCount does not increase. Spawning again after Enable fired BoxSpawnedEvent once and GetSpawnCount increased.
- When DespawnBox and then SpawnBox were called while disabled, IsSpawned became true, but BoxSpawnedEvent did not fire.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
