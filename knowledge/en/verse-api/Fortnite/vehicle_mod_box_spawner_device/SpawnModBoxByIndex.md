# vehicle_mod_box_spawner_device.SpawnModBoxByIndex

> Summary: Spawn the mod box at `Index` in the device's list. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`. * The first index in the list is `0` for Custom List Mod 1. * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn the mod box at `Index` in the device's list. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`.
# * The first index in the list is `0` for Custom List Mod 1.
# * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
SpawnModBoxByIndex<public>(Index:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `DespawnBox → SpawnModBoxByIndex(1)` → `spawnedEvents=0 eventIndex=-99 current=-1 spawned=false`
<!-- CHK:BEGIN -->

## Notes
- With index 1, which IsValidIndex does not accept, no box spawned and BoxSpawnedEvent did not fire.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnmodboxbyindex_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # Spawns a box only for a usable number. No box appears for an unusable number.
        if (Device.IsValidIndex[1]):
            Device.SpawnModBoxByIndex(1)
```
