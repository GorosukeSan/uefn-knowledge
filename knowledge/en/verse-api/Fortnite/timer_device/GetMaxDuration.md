# timer_device.GetMaxDuration

> Summary: Returns the maximum duration of the timer (in seconds).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the maximum duration of the timer (in seconds).
GetMaxDuration<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetMaxDuration as placed` → `60.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmaxduration_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Print("最大時間 {Device.GetMaxDuration()} 秒")
```
