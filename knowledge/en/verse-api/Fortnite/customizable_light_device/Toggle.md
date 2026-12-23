# customizable_light_device.Toggle

> Summary: Toggles between `TurnOn` and `TurnOff`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `TurnOn` and `TurnOff`.
Toggle<public>():void = external {}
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

# `TurnOn` と `TurnOff` を切り替える。
toggle_example := class(creative_device):
    @editable
    Target:customizable_light_device = customizable_light_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Toggle()
```
