# tracker_device.IncreaseTargetValue

> Summary: Increases the target value for `Agent` by 1.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Increases the target value for `Agent` by 1.
IncreaseTargetValue<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Assign → IncreaseTargetValue(P) → GetTarget` → `target=10->11`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

increasetargetvalue_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.IncreaseTargetValue(Agent)
```
