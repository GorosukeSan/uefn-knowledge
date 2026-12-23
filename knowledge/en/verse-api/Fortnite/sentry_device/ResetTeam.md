# sentry_device.ResetTeam

> Summary: Resets the sentry to the original team designated in the device options.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the sentry to the original team designated in the device options.
ResetTeam<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resetteam_example := class(creative_device):
    @editable
    Device:sentry_device = sentry_device{}

    OnBegin<override>()<suspends>:void =
        Device.ResetTeam()
```
