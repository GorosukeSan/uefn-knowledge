# vehicle_mod_box_spawner_device.CycleToNextValidIndex

> Summary: If the mod box is spawned, respawn it as the next valid entry in the list without triggering `BoxDestroyEvent`. * If the mod box is not spawned, that will be the next mod box. * The list wraps, which means the first index is considered directly after the last index. * Does nothing if this device is disabled or *Possible Mods* is not set to `Custom List`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# If the mod box is spawned, respawn it as the next valid entry in the list without triggering `BoxDestroyEvent`.
# * If the mod box is not spawned, that will be the next mod box.
# * The list wraps, which means the first index is considered directly after the last index.
# * Does nothing if this device is disabled or *Possible Mods* is not set to `Custom List`.
CycleToNextValidIndex<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetCurrentIndex changes over CycleToNextValidIndex x4` → `-1->-1->-1->-1->-1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

cycletonextvalidindex_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.CycleToNextValidIndex()
        Print("MOD 番号 {Device.GetCurrentIndex()}")
```
