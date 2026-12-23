# fuel_pump_device.Reset

> Summary: Resets fuel stock to *Fuel Capacity* value.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets fuel stock to *Fuel Capacity* value.
(/Fortnite.com/Devices/fuel_pump_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 燃料の在庫を*Fuel Capacity*の値に戻す。
reset_example := class(creative_device):
    @editable
    Target:fuel_pump_device = fuel_pump_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
