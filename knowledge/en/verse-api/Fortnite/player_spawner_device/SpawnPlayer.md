# player_spawner_device.SpawnPlayer

> Summary: Spawn `Player` from this device. Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player. If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Spawn `Player` from this device.
# Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player.
# If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
SpawnPlayer<public>(Player:player):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
