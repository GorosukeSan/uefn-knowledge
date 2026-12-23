# shooting_range_target_device.HopUp

> Summary: Moves an active (standing upright) target up slightly, in an effort to make it harder to hit.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Moves an active (standing upright) target up slightly, in an effort to make it harder to hit.
HopUp<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hopup_example := class(creative_device):
    @editable
    Device:shooting_range_target_device = shooting_range_target_device{}

    OnBegin<override>()<suspends>:void =
        Device.HopUp()
```
