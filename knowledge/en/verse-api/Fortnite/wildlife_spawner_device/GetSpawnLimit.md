# wildlife_spawner_device.GetSpawnLimit

> Summary: Returns the spawn limit of the device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the spawn limit of the device.
GetSpawnLimit<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSpawnLimit as placed` → `10`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

getspawnlimit_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Print("同時に出せる数の上限 {Device.GetSpawnLimit()}")
```
