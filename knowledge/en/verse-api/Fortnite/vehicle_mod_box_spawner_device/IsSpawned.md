# vehicle_mod_box_spawner_device.IsSpawned

> Summary: Check if this device currently has a spawned mod box.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Check if this device currently has a spawned mod box.
IsSpawned<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SpawnBox → IsSpawned → DespawnBox → IsSpawned` → `afterSpawn=true afterDespawn=false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isspawned_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsSpawned[]):
            Print("箱は出ている")
        else:
            Print("箱は出ていない")
```
