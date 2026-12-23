# tracker_device.GetTarget

> Summary: Returns the target value that must be achieved in order for `CompleteEvent` to trigger. Clamped to `0 <= GetTarget <= 10000`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the target value that must be achieved in order for `CompleteEvent` to trigger.
# Clamped to `0 <= GetTarget <= 10000`.
GetTarget<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTarget as placed` → `10`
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
        Print("目標値 {Device.GetTarget()}")
```
