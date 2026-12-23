# mutator_zone_device.GetAgentsInVolume

> Summary: Returns an array of agents that are currently occupying the volume.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently occupying the volume.
GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Verified (v44.00, in the editor; IsInVolume and GetAgentsInVolume agree inside and outside): `IsInVolume and GetAgentsInVolume outside → TeleportTo inside → the same after 0.5 seconds → UpdateSelectedClass / Team → move back` → `outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getagentsinvolume_example := class(creative_device):
    @editable
    Device:mutator_zone_device = mutator_zone_device{}

    OnBegin<override>()<suspends>:void =
        # ゾーン内にいる全員を取得する。
        Agents := Device.GetAgentsInVolume()
        Print("ゾーン内の人数: {Agents.Length}")
```
