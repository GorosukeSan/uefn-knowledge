# nitro_hoop_device.StartCooldown

> Summary: Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seconds` seconds. `Seconds` is clamped to a minimum of `1.0`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seconds` seconds.
# `Seconds` is clamped to a minimum of `1.0`.
StartCooldown<public>(Seconds:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- `Seconds` can be fitted into a minimum of `1.0`.
