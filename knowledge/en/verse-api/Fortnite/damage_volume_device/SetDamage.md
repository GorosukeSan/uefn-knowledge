# damage_volume_device.SetDamage

> Summary: Sets the damage to be applied each tick within the volume. `Damage` is clamped between `1` and `500`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the damage to be applied each tick within the volume. `Damage` is clamped between `1` and `500`.
SetDamage<public>(Damage:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back (0 and negative values become 1) and the default): `SetDamage(0) → GetDamage → IsInVolume and GetAgentsInVolume outside → TeleportTo inside → the same after 0.5 seconds → move back → restore the damage` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## Notes
- `Damage` is clamped to 1-500

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボリューム内で毎ティック与えるダメージ量を設定する。`Damage` は `1` から `500` に丸められる。
setdamage_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetDamage(10)
```
