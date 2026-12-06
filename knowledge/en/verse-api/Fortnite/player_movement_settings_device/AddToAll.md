# player_movement_settings_device.AddToAll

> Summary: Adds the movement settings to all the agents in the scene, activating if it is in the highest priority. * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Adds the movement settings to all the agents in the scene, activating if it is in the highest priority.
# * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
AddToAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
