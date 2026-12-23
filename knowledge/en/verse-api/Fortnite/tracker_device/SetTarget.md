# tracker_device.SetTarget

> Summary: Sets the target value that must be achieved in order for `CompleteEvent` to trigger. Clamped to `0 <= TargetValue <= 10000`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the target value that must be achieved in order for `CompleteEvent` to trigger.
# Clamped to `0 <= TargetValue <= 10000`.
SetTarget<public>(TargetValue:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetTarget(5) → GetTarget, then restore` → `before=10 after=5`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settarget_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTarget(5)
```
