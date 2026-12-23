# emp_volume_hazard_rocketracing_device.Disable

> Summary: Disable this device. While disabled, this has no effect on Rocket Racing Vehicles.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disable this device. While disabled, this has no effect on Rocket Racing Vehicles.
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

# このデバイスを無効にする。無効の間は Rocket Racing ビークルに影響しない。
disable_example := class(creative_device):
    @editable
    Target:emp_volume_hazard_rocketracing_device = emp_volume_hazard_rocketracing_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
