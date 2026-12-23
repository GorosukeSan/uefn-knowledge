# class_selector_ui_device.Show

> Summary: Show the *Class Selector UI* to `Agent`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Show the *Class Selector UI* to `Agent`.
Show<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` に *Class Selector UI* を表示する。
show_example := class(creative_device):
    @editable
    Target:class_selector_ui_device = class_selector_ui_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Show(Agent)
```
