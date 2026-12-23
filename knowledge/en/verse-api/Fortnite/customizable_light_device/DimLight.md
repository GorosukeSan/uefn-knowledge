# customizable_light_device.DimLight

> Summary: Dims the light by *Dimming Amount*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Dims the light by *Dimming Amount*.
DimLight<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `TurnOff → TurnOn → DimLight → UndimLight → Toggle → Toggle → Reset → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# *Dimming Amount* の分だけ光を暗くする。
dimlight_example := class(creative_device):
    @editable
    Target:customizable_light_device = customizable_light_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DimLight()
```
