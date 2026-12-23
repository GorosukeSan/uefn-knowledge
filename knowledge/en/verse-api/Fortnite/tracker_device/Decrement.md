# tracker_device.Decrement

> Summary: Decrease the tracked value by *Amount to Change on Received Signal* for `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Decrease the tracked value by *Amount to Change on Received Signal* for `Agent`.
Decrement<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetValue(P, 2) → Decrement, SetValue(P, 0) → Decrement (does it go below 0?)` → `2-1=1 0-1=0`
<!-- CHK:BEGIN -->

## Notes
- Decreasing when the value was 0 left it at 0.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

decrement_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Decrement(Agent)
```
