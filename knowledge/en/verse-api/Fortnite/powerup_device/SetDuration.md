# powerup_device.SetDuration

> Summary: Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently applied effects.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
SetDuration<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
