# day_sequence_device.FadeIn

> Summary: Fades in this device's visual effects at the speed set by `FadeSpeed`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Fades in this device's visual effects at the speed set by `FadeSpeed`.
FadeIn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `IsEnabled → Disable → IsEnabled → Enable → IsEnabled → FadeOut → FadeIn` → `start=1 disable=0 enable=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Fades in the visual effects of this device at the speed of `FadeSpeed`.
fadein_example := class(creative_device):
    @editable
    Target:day_sequence_device = day_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.FadeIn()
```
