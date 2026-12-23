# movement_modulator_device.ClearMovementSpeed

> Summary: Clears movement speed effects from the provided `Agent` applied by this device. This does not affect velocity or impulses.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears movement speed effects from the provided `Agent` applied by this device.
# This does not affect velocity or impulses.
ClearMovementSpeed<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Activate(P) → ApplyMovementSpeed(P, 3 values) → ClearMovementSpeed → Deactivate(P) → DeactivateForAll → Disable → Enable` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

clearmovementspeed_example := class(creative_device):
    @editable
    Device:movement_modulator_device = movement_modulator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.ClearMovementSpeed(Agent)
```
