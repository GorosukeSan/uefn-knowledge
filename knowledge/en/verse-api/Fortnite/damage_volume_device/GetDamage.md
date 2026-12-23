# damage_volume_device.GetDamage

> Summary: Returns the damage to be applied each tick within the volume.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the damage to be applied each tick within the volume.
GetDamage<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back (0 and negative values become 1) and the default): `SetDamage(0) → GetDamage → IsInVolume and GetAgentsInVolume outside → TeleportTo inside → the same after 0.5 seconds → move back → restore the damage` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボリューム内で毎ティック与えるダメージ量を返す。
getdamage_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetDamage()
        Print("GetDamage の値: {Value}")
```
