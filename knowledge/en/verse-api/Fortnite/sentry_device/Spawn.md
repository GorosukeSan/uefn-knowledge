# sentry_device.Spawn

> Summary: Spawns the sentry.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns the sentry.
Spawn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:sentry_device = sentry_device{}

    OnBegin<override>()<suspends>:void =
        Device.Spawn()
```
