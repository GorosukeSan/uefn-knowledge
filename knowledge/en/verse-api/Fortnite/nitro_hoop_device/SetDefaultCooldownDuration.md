# nitro_hoop_device.SetDefaultCooldownDuration

> Summary: Set the default duration of the cooldown state to `Seconds`. * `Seconds` is clamped between `1.0` and `60.0`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the default duration of the cooldown state to `Seconds`.
# * `Seconds` is clamped between `1.0` and `60.0`.
SetDefaultCooldownDuration<public>(Seconds:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- The value is clamped to the range `1.0` to `60.0`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setdefaultcooldownduration_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetDefaultCooldownDuration(10.0)
```
