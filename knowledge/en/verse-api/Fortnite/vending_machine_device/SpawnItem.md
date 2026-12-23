# vending_machine_device.SpawnItem

> Summary: Spawns an item.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns an item.
SpawnItem<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `CycleToNextItem → SpawnItem → Disable → Enable` → `no error`
- Partially verified (v44.00, in the editor): `SpawnItem → CycleToNextItem → SpawnItem → Disable → SpawnItem → Enable → SpawnItem. Running total of ItemSpawnedEvent` → `| spawn: item=0 | cycle: item=0 | spawn2: item=0 | off: item=0 | on: item=0 `
- Partially verified (v44.00, in the editor): SpawnItem from Verse did not fire ItemSpawnedEvent (this event passes the agent who bought). Checked in the default state with no product set.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnitem_example := class(creative_device):
    @editable
    Device:vending_machine_device = vending_machine_device{}

    OnBegin<override>()<suspends>:void =
        Device.SpawnItem()
```
