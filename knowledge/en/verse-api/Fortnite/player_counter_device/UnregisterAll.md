# player_counter_device.UnregisterAll

> Summary: Clears all players from the list of registered players. *Track Registered Players* determines how registered players are counted.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears all players from the list of registered players.
# *Track Registered Players* determines how registered players are counted.
UnregisterAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register(P) → UnregisterAll → GetCount` → `count=1->0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

unregisterall_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.UnregisterAll()
```
