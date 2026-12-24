# vehicle_mod_box_spawner_device.GetSpawnCount

> Summary: Returns the number of times the device has spawned a mod box.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the number of times the device has spawned a mod box.
GetSpawnCount<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetSpawnCount → GetSpawnCount after each of 2 respawns` → `counts=7->8->9`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getspawncount_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Print("Times a box has spawned {Device.GetSpawnCount()}")
```
