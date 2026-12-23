# service_station_device.SetMaxHealth

> Summary: Sets the maximum health state of the object. * MaxHealth will be clamped between 1.0 and Inf. * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the maximum health state of the object.
# * MaxHealth will be clamped between 1.0 and Inf.
# * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

setmaxhealth_example := class(creative_device):
    @editable
    Device:service_station_device = service_station_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetMaxHealth(500.0)
```
