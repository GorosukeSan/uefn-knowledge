# day_sequence_device.Enable

> Summary: Enables this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables this device.
Enable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `IsEnabled → Disable → IsEnabled → Enable → IsEnabled → FadeOut → FadeIn` → `start=1 disable=0 enable=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Enables this device.
enable_example := class(creative_device):
    @editable
    Target:day_sequence_device = day_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
