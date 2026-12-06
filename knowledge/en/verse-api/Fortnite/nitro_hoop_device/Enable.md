# nitro_hoop_device.Enable

> Summary: Enable the device. If the device is currently in the cooldown state, this also ends the cooldown state.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Enable the device. If the device is currently in the cooldown state, this also ends the cooldown state.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
