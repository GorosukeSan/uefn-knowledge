# player_counter_device.Register

> Summary: Adds the player to the registered player list. *Track Registered Players* determines how registered players are counted.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the player to the registered player list.
# *Track Registered Players* determines how registered players are counted.
Register<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `UnregisterAll → subscribe to CountedEvent and Register(P)` → `countedEvents=0 count=1 isCounted=true`
- Partially verified (v44.00, in the editor): `Register the same player twice and see how it relates to RemovedEvent on the Unregister side` → `afterDoubleRegister count=1 countedEvents=0 | afterUnregister count=0 removedEvents=1`
