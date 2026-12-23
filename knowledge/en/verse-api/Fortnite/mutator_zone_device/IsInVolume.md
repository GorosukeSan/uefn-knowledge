# mutator_zone_device.IsInVolume

> Summary: Is true when `Agent` is in the zone.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true when `Agent` is in the zone.
IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; IsInVolume and GetAgentsInVolume agree inside and outside): `IsInVolume and GetAgentsInVolume outside → TeleportTo inside → the same after 0.5 seconds → UpdateSelectedClass / Team → move back` → `outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isinvolume_example := class(creative_device):
    @editable
    Device:mutator_zone_device = mutator_zone_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # ボタンを押した人がゾーン内か調べる。
        if (Device.IsInVolume[Agent]):
            Print("ゾーン内にいる")
        else:
            Print("ゾーンの外にいる")
```
