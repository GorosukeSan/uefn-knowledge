# player_counter_device.DecrementTargetCount

> Summary: Decrements *Target Player Count* by `1`. Immediately triggers a new comparison.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Decrements *Target Player Count* by `1`. Immediately triggers a new comparison.
DecrementTargetCount<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `DecrementTargetCount from targets 0 and 2` → `0-1=0 2-1=1`
<!-- CHK:BEGIN -->

## Notes
- Decreasing when the target is 0 left it at 0.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

decrementtargetcount_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.DecrementTargetCount()
        Print("Target: {Device.GetTargetCount()}")
```
