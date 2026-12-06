# roly_poly.SetFrightened

> Summary: Set the Frightened status of the Roly Poly. * Setting to true will frighten the Roly Poly. * Setting to false will soothe the Roly Poly. * An 'agent' can be provided and will be passed back as the signaled events 'agent'. * Depending on the state the Roly Poly is in, it may take a few seconds for the FrightenedEvent to be signaled. Ex. When a player is in the Roly Poly, it will buck the player and enter the frightened state when it lands on solid ground.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the Frightened status of the Roly Poly.
# * Setting to true will frighten the Roly Poly.
# * Setting to false will soothe the Roly Poly.
# * An 'agent' can be provided and will be passed back as the signaled events 'agent'.
# * Depending on the state the Roly Poly is in, it may take a few seconds for the FrightenedEvent to be signaled. Ex. When a player is in the Roly Poly, it will buck the player and enter the frightened state when it lands on solid ground.
SetFrightened<public>(Frightened:logic, Agent:?agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Depending on the state, it can take a few seconds until `FrightenedEvent` is notified (if a player is riding, the player is thrown off when it lands on the ground and it becomes frightened).
