# input_trigger_device.Disable

> Summary: Disables this device. A disabled Input Trigger will not listen for inputs and will never show on the HUD.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Disables this device.
# A disabled Input Trigger will not listen for inputs
# and will never show on the HUD.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
