# hiding_prop_device.HideNearbyPlayers

> Summary: Hides all players within the provided meters of a hiding prop. Returns an array of all players that were hidden. This event will not allow more players than is specified in 'MaxNumberOfOccupants' to be hidden in this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Hides players within `DistanceInMeters` meters of the hiding place and returns the hidden `[]player`.
hidenearbyplayers_example := class(creative_device):
    @editable
    Target:hiding_prop_device = hiding_prop_device{}

    OnBegin<override>()<suspends>:void =
        Players := Target.HideNearbyPlayers(15.0)
        Print("HideNearbyPlayers: {Players.Length} players")
```
