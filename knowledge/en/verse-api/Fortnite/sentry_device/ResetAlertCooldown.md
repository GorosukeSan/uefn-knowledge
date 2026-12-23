# sentry_device.ResetAlertCooldown

> Summary: Resets the alert state.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the alert state.
ResetAlertCooldown<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resetalertcooldown_example := class(creative_device):
    @editable
    Device:sentry_device = sentry_device{}

    OnBegin<override>()<suspends>:void =
        Device.ResetAlertCooldown()
```
