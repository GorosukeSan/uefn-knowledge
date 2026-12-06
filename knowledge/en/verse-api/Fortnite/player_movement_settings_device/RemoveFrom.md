# player_movement_settings_device.RemoveFrom

> Summary: Removes the movement settings from the provided agent. Fails if the provided agent doesn't have the movement settings applied.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Removes the movement settings from the provided agent.
# Fails if the provided agent doesn't have the movement settings applied.
RemoveFrom<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
