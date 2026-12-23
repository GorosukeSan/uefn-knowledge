# emp_volume_hazard_rocketracing_device.Enable

> Summary: Enable this device. While enabled, this slows Rocket Racing Vehicles.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enable this device. While enabled, this slows Rocket Racing Vehicles.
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

# このデバイスを有効にする。有効の間は Rocket Racing ビークルを減速させる。
enable_example := class(creative_device):
    @editable
    Target:emp_volume_hazard_rocketracing_device = emp_volume_hazard_rocketracing_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
