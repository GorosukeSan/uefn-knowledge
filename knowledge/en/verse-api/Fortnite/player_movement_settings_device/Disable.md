# player_movement_settings_device.Disable

> Summary: Disables this device, revoking its change to the registered player characters. Disabling this does not clear the list of registered players.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Disables this device, revoking its change to the registered player characters.
# Disabling this does not clear the list of registered players.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
