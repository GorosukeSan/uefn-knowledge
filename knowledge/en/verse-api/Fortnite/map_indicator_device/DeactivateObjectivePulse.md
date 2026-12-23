# map_indicator_device.DeactivateObjectivePulse

> Summary: Deactivates the objective pulse at `Agent`'s location.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Deactivates the objective pulse at `Agent`'s location.
DeactivateObjectivePulse<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `ActivateObjectivePulse(P) → 0.3 seconds → DeactivateObjectivePulse(P) → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

deactivateobjectivepulse_example := class(creative_device):
    @editable
    Device:map_indicator_device = map_indicator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.DeactivateObjectivePulse(Agent)
```
