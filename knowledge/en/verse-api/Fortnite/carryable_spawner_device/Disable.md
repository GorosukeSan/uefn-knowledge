# carryable_spawner_device.Disable

> Summary: Disables this device, preventing it from listening for inputs and sending events. When disabled, the carryable is unspawned, if it exists.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Disables this device, preventing it from listening for inputs and sending events.
# When disabled, the carryable is unspawned, if it exists.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
