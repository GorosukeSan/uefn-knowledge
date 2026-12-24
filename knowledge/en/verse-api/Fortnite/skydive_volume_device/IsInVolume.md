# skydive_volume_device.IsInVolume

> Summary: Is true when `Agent` is in the volume.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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
- v44.00: `IsInVolume and GetAgentsInVolume outside → TeleportTo inside → 0.5 seconds → the same and events → move back → 0.5 seconds → the same and events → EnableVolumeLocking → DisableVolumeLocking` → `outside in=0 n=0 | inside in=1 n=1 ev=enter,occupied | back in=0 n=0 ev=exit,emptied`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isinvolume_example := class(creative_device):
    @editable
    Device:skydive_volume_device = skydive_volume_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.IsInVolume[Agent]):
            Print("Inside the volume")
        else:
            Print("Outside the volume")
```
