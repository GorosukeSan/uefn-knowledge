# overlord_spire_device.Spawn

> Summary: Spawns the Spire, causing it to become visible and enabling collision *  Does nothing if the Spire is already spawned or destroyed
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns the Spire, causing it to become visible and enabling collision
# *  Does nothing if the Spire is already spawned or destroyed
Spawn<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to SpawnEvent and Spawn` → `before: spawned=0 activated=0 destroyed=0 enabled=1 health=3000.000000/3000.000000 | after: spawned=1 activated=0 destroyed=0 enabled=1 health=3000.000000/3000.000000 spawnEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Spawn()
```
