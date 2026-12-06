# end_game_device.Activate

> Summary: Ends the round/game. Uses `Agent`'s team to determine if the round/game ends when *Activating Team* is enabled.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Ends the round/game. Uses `Agent`'s team to determine if the round/game ends when *Activating Team* is enabled.
Activate<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
