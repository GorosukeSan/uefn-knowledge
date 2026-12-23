# sentry_device.Pacify

> Summary: Puts the sentry into the pacify state, preventing from entering the alert (attacking) state.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Puts the sentry into the pacify state, preventing from entering the alert (attacking) state.
Pacify<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pacify_example := class(creative_device):
    @editable
    Device:sentry_device = sentry_device{}

    OnBegin<override>()<suspends>:void =
        # 警戒状態に入らないようなだめる。
        Device.Pacify()
```
