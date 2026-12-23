# damage_volume_device.UpdateSelectedClass

> Summary: Updates *Selected Class* to `Agent`'s class.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Updates *Selected Class* to `Agent`'s class.
UpdateSelectedClass<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetDamage(0) → GetDamage → IsInVolume and GetAgentsInVolume outside → TeleportTo inside → the same after 0.5 seconds → move back → restore the damage` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# *Selected Class* を `Agent` のクラスに更新する。
updateselectedclass_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.UpdateSelectedClass(Agent)
```
