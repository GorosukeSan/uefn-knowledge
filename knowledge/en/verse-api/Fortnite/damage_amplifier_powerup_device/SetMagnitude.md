# damage_amplifier_powerup_device.SetMagnitude

> Summary: Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently applied effects. For the Damage Amplifier Powerup, this is the damage multiplier.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
# For the Damage Amplifier Powerup, this is the damage multiplier.
SetMagnitude<public>(Magnitude:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `GetMagnitude → SetMagnitude(2.5) and (-1) → read back → restore. GetDuration → SetDuration(7) and (-3) → read back` → `magnitude 2.000000 -> 2.500000 -> neg 0.000000 | duration 3.000000 -> 7.000000 -> neg 0.000000`

## Notes
- Not reflected in effects that are already applied

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# パワーアップの *Magnitude* を設定する。
setmagnitude_example := class(creative_device):
    @editable
    Target:damage_amplifier_powerup_device = damage_amplifier_powerup_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetMagnitude(1.5)
```
