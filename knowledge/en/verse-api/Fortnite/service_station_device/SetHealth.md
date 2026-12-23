# service_station_device.SetHealth

> Summary: Sets the health state of the object to `Health`. * Health state will be clamped between 1.0 and `GetMaxHealth`. * Health state cannot be directly set to 0.0. To eliminate `healthful` objects use the `damageable.Damage` functions instead.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the health state of the object to `Health`.
# * Health state will be clamped between 1.0 and `GetMaxHealth`.
# * Health state cannot be directly set to 0.0. To eliminate `healthful` objects use the `damageable.Damage` functions instead.
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- You cannot set health directly to 0.0. Use `damageable.Damage` to defeat the target.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

sethealth_example := class(creative_device):
    @editable
    Device:service_station_device = service_station_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetHealth(100.0)
```
