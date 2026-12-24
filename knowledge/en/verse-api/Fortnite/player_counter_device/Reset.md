# player_counter_device.Reset

> Summary: Resets *Target Player Count* to the default value defined in the device settings. If *Target Player Count* was previously incremented or decremented, this reset immediately triggers a new comparison.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets *Target Player Count* to the default value defined in the device settings. If *Target Player Count* was previously incremented or decremented, this reset immediately triggers a new comparison.
(/Fortnite.com/Devices/player_counter_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Register(P) → Reset → GetCount / IsCounted[P]` → `count=1->1 isCounted=true`
- v44.00: `Change the target player count, then Reset, and check whether the target goes back (the target, not the count)` → `target=2->3->2 count=1`
<!-- CHK:BEGIN -->

## Notes
- After changing the target number of players and then calling Reset, the target returned to its original value (2 → 3 → 2).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        # Resets the target count to its original value. The counted players do not change.
        Device.Reset()
```
