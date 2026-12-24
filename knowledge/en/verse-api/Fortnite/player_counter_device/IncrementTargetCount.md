# player_counter_device.IncrementTargetCount

> Summary: Increments *Target Player Count* by `1`. Immediately triggers a new comparison.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Increments *Target Player Count* by `1`. Immediately triggers a new comparison.
IncrementTargetCount<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `IncrementTargetCount → GetTargetCount` → `target=2->3`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

incrementtargetcount_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.IncrementTargetCount()
        Print("Target: {Device.GetTargetCount()}")
```
