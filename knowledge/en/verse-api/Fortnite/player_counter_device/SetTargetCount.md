# player_counter_device.SetTargetCount

> Summary: Sets the number of players required for this counter to succeed. Immediately triggers a new comparison.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the number of players required for this counter to succeed. Immediately triggers a new comparison.
SetTargetCount<public>(Count:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTargetCount(3) → GetTargetCount, then restore` → `before=2 after=3`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settargetcount_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTargetCount(3)
```
