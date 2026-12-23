# powerup_device.SetDuration

> Summary: Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently applied effects.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
SetDuration<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setduration_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        # すでに適用中の効果には反映されない。
        Device.SetDuration(20.0)
```
