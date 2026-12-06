# nitro_hoop_device.SetDefaultCooldownDuration

> Summary: Set the default duration of the cooldown state to `Seconds`. * `Seconds` is clamped between `1.0` and `60.0`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the default duration of the cooldown state to `Seconds`.
# * `Seconds` is clamped between `1.0` and `60.0`.
SetDefaultCooldownDuration<public>(Seconds:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- The value is clamped to the range `1.0` to `60.0`.
