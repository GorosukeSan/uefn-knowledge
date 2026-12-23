# hiding_prop_device.HideNearbyPlayers

> Summary: Hides all players within the provided meters of a hiding prop. Returns an array of all players that were hidden. This event will not allow more players than is specified in 'MaxNumberOfOccupants' to be hidden in this device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides all players within the provided meters of a hiding prop.
# Returns an array of all players that were hidden.
# This event will not allow more players than is specified in 'MaxNumberOfOccupants' to be hidden in this device.
HideNearbyPlayers<public>(DistanceInMeters:float):[]player = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- More than `MaxNumberOfOccupants` players cannot be hidden.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 隠れ場所から`DistanceInMeters`メートル以内にいるプレイヤーを隠し、隠れた`[]player`を返す。
hidenearbyplayers_example := class(creative_device):
    @editable
    Target:hiding_prop_device = hiding_prop_device{}

    OnBegin<override>()<suspends>:void =
        Players := Target.HideNearbyPlayers(15.0)
        Print("HideNearbyPlayers: {Players.Length} 人")
```
