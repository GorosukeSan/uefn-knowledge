# damage_volume_device.GetAgentsInVolume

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
- Verified (v44.00, in the editor; IsInVolume and GetAgentsInVolume agree inside and outside): `SetDamage(0) → GetDamage → IsInVolume and GetAgentsInVolume outside → TeleportTo inside → the same after 0.5 seconds → move back → restore the damage` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボリューム内に現在いる `agent` の配列を返す。
getagentsinvolume_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Target.GetAgentsInVolume()
        Print("GetAgentsInVolume: {Agents.Length} 人")
```
