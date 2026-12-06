# map_controller_device.Enable

> Summary: Enables the device. Enabling the device will allow it to be activated, both by incoming events, and by trigger if using *Activate on Trigger*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Enables the device.
# Enabling the device will allow it to be activated, both by incoming events, and by trigger if using *Activate on Trigger*.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
