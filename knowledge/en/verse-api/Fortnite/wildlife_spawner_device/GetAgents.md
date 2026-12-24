# wildlife_spawner_device.GetAgents

> Summary: Get all agents created by this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Get all agents created by this device.
GetAgents<public>()<transacts>:[]agent = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Spawn x2 → number of GetAgents → after Despawn` → `after2Spawns=2 afterDespawn=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

getagents_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Animals := Device.GetAgents()
        Print("Spawned wildlife: {Animals.Length}")
```
