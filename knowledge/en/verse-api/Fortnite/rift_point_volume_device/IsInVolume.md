# rift_point_volume_device.IsInVolume

> Summary: Is true when `Agent` is in the volume.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true when `Agent` is in the volume.
IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isinvolume_example := class(creative_device):
    @editable
    Device:rift_point_volume_device = rift_point_volume_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.IsInVolume[Agent]):
            Print("ボリューム内にいる")
        else:
            Print("ボリュームの外にいる")
```
