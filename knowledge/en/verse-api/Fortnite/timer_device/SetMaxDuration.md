# timer_device.SetMaxDuration

> Summary: Sets the maximum duration of the timer (in seconds).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the maximum duration of the timer (in seconds).
SetMaxDuration<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetMaxDuration(20) → GetMaxDuration, then restore` → `before=60.000000 after=20.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setmaxduration_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetMaxDuration(90.0)
        Device.Start()
```
