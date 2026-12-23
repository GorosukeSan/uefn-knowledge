# skydive_volume_device.GetAgentsInVolume

> Summary: Returns an array of agents that are currently occupying the volume.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently occupying the volume.
GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `IsInVolume and GetAgentsInVolume outside → TeleportTo inside → 0.5 seconds → the same and events → move back → 0.5 seconds → the same and events → EnableVolumeLocking → DisableVolumeLocking` → `outside in=0 n=0 | inside in=1 n=1 ev=enter,occupied | back in=0 n=0 ev=exit,emptied`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getagentsinvolume_example := class(creative_device):
    @editable
    Device:skydive_volume_device = skydive_volume_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Device.GetAgentsInVolume()
        Print("ボリューム内: {Agents.Length} 人")
```
