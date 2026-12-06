# damage_amplifier_powerup_device.SetMagnitude

> Summary: Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently applied effects. For the Damage Amplifier Powerup, this is the damage multiplier.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
# For the Damage Amplifier Powerup, this is the damage multiplier.
SetMagnitude<public>(Magnitude:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Not reflected in effects that are already applied
