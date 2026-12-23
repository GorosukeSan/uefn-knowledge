# shooting_range_target_device.PopDown

> Summary: Causes a target to transition from standing upright (active) to lying flat (inactive).
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Causes a target to transition from standing upright (active) to lying flat (inactive).
PopDown<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

popdown_example := class(creative_device):
    @editable
    Device:shooting_range_target_device = shooting_range_target_device{}

    OnBegin<override>()<suspends>:void =
        # ターゲットを倒す。
        Device.PopDown()
```
