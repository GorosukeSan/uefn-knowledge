# mutator_zone_device.UpdateSelectedClass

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
- Partially verified (v44.00, in the editor): `IsInVolume and GetAgentsInVolume outside → TeleportTo inside → the same after 0.5 seconds → UpdateSelectedClass / Team → move back` → `outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

updateselectedclass_example := class(creative_device):
    @editable
    Device:mutator_zone_device = mutator_zone_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 選択クラスを押した人のクラスにする。
        Device.UpdateSelectedClass(Agent)
```
