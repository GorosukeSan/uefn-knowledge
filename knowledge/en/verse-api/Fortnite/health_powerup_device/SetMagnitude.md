# health_powerup_device.SetMagnitude

> Summary: Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently applied effects. For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
# For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
SetMagnitude<public>(Magnitude:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
