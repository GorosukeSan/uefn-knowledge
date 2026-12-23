# boost_pad_rocketracing_device.Enable

> Summary: Enable this device. While enabled, this applies speed to Rocket Racing Vehicles driving over it.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enable this device. While enabled, this applies speed to Rocket Racing Vehicles driving over it.
Enable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを有効にする。有効の間は上を走る Rocket Racing ビークルに速度を与える。
enable_example := class(creative_device):
    @editable
    Target:boost_pad_rocketracing_device = boost_pad_rocketracing_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
