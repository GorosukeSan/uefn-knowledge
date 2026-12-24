# text_button_base.OnClick

> Summary: Subscribable event that fires when the button is clicked.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Subscribable event that fires when the button is clicked.
OnClick<public>():listenable(widget_message) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `OnClick().Subscribe → 0.2 seconds → Cancel (without pressing)` → `subscribed clicks=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

onclick_example := class(creative_device):
    Label<localizes>:message = "OK"

    OnBegin<override>()<suspends>:void =
        Button := button_loud{DefaultText := Label}
        Button.OnClick().Subscribe(OnClicked)

    OnClicked(Message:widget_message):void =
        Print("The button was clicked")
```
