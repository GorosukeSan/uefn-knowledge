# timer_device.SetActiveDuration

> Summary: Sets the remaining time (in seconds) on the timer, if active, on `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the remaining time (in seconds) on the timer, if active, on `Agent`.
SetActiveDuration<public>(Time:float, Agent:agent):void = external {}

# Sets the remaining time (in seconds) on the timer, if active. Use this function if the timer is set to use the same time for all `agent`'s.
SetActiveDuration<public>(Time:float):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetMaxDuration(30) / SetActiveDuration(10) → Get` → `max=30.000000 active=10.000000 perAgent=false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setactiveduration_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Device.SetActiveDuration(30.0)
```
