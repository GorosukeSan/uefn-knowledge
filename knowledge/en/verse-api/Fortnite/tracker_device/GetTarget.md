# tracker_device.GetTarget

> Summary: Returns the target value that must be achieved in order for `CompleteEvent` to trigger. Clamped to `0 <= GetTarget <= 10000`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the target value that must be achieved in order for `CompleteEvent` to trigger.
# Clamped to `0 <= GetTarget <= 10000`.
GetTarget<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetTarget as placed` → `10`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettarget_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Print("Target value {Device.GetTarget()}")
```
