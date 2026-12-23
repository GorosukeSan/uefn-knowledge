# movement_modulator_device.ApplyMovementSpeed

> Summary: Applies the provided `SpeedEffect` to the `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Applies the provided `SpeedEffect` to the `Agent`.
ApplyMovementSpeed<public>(Agent:agent, MovementSpeed:movement_modulator_speed):void = external {}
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

applymovementspeed_example := class(creative_device):
    @editable
    Device:movement_modulator_device = movement_modulator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を 5 秒間 1.5 倍速にする。
        Speed := movement_modulator_speed{SpeedMultiplier := 1.5, Duration := 5.0}
        Device.ApplyMovementSpeed(Agent, Speed)
```
