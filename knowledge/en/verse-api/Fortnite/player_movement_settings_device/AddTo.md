# player_movement_settings_device.AddTo

> Summary: Adds the movement settings to the provided agent, activating if it is in the highest priority. * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently. * Fails if the provided agent is unsupported including NPC agents like Guard, Wildlife or Custom NPCs.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the movement settings to the provided agent, activating if it is in the highest priority.
# * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
# * Fails if the provided agent is unsupported including NPC agents like Guard, Wildlife or Custom NPCs.
AddTo<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Fails with unsupported `agent`, such as NPC agents like guards.
