# hiding_prop_device.HideNearbyPlayers

> Summary: Hides all players within the provided meters of a hiding prop. Returns an array of all players that were hidden. This event will not allow more players than is specified in 'MaxNumberOfOccupants' to be hidden in this device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides all players within the provided meters of a hiding prop.
# Returns an array of all players that were hidden.
# This event will not allow more players than is specified in 'MaxNumberOfOccupants' to be hidden in this device.
HideNearbyPlayers<public>(DistanceInMeters:float):[]player = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- More than `MaxNumberOfOccupants` players cannot be hidden.
