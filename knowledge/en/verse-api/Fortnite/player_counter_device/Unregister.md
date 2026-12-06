# player_counter_device.Unregister

> Summary: Removes the player from the registered player list. *Track Registered Players* determines how registered players are counted.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the player from the registered player list.
# *Track Registered Players* determines how registered players are counted.
Unregister<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register(P) → subscribe to RemovedEvent and Unregister(P)` → `removedEvents=1 count=0 isCounted=false`
