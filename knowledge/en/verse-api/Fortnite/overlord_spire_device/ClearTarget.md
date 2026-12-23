# overlord_spire_device.ClearTarget

> Summary: Removes the target set from `SetTarget` and allows the Spire to return to its normal targeting pattern
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the target set from `SetTarget` and allows the Spire to return to its normal targeting pattern
ClearTarget<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTarget(option{P}) → subscribe to TargetChangeEvent and ClearTarget` → `targetChangeEventsOnClear=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

cleartarget_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.ClearTarget()
```
