# customizable_light_device.UndimLight

> Summary: Brightens the light by *Dimming Amount*.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Brightens the light by *Dimming Amount*.
UndimLight<public>():void = external {}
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

# *Dimming Amount* の分だけ光を明るくする。
undimlight_example := class(creative_device):
    @editable
    Target:customizable_light_device = customizable_light_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.UndimLight()
```
