# boost_pad_rocketracing_device.Disable

> Summary: Disable this device. While disabled, this will not affect Rocket Racing Vehicles driving over it.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disable this device. While disabled, this will not affect Rocket Racing Vehicles driving over it.
Disable<override>():void = external {}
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

# このデバイスを無効にする。無効の間は上を走る Rocket Racing ビークルに影響しない。
disable_example := class(creative_device):
    @editable
    Target:boost_pad_rocketracing_device = boost_pad_rocketracing_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
