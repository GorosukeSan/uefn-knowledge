# vehicle_mod_box_spawner_device.SpawnLastChosenMod

> Summary: Spawn the same mod box this device spawned before the current one. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`. * Does nothing if this device is disabled or has not spawned more than one mod box.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn the same mod box this device spawned before the current one. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`.
# * Does nothing if this device is disabled or has not spawned more than one mod box.
SpawnLastChosenMod<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SpawnModBoxByIndex(2) → DespawnBox → SpawnLastChosenMod` → `spawnedEvents=1 eventIndex=-1 spawned=true`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnlastchosenmod_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.DespawnBox()
        Device.SpawnLastChosenMod()
```
