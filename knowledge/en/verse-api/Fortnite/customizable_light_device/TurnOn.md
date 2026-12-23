# customizable_light_device.TurnOn

> Summary: Turns on the light.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Turns on the light.
TurnOn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `TurnOff → TurnOn → DimLight → UndimLight → Toggle → Toggle → Reset → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ライトをつける。
turnon_example := class(creative_device):
    @editable
    Target:customizable_light_device = customizable_light_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.TurnOn()
```
