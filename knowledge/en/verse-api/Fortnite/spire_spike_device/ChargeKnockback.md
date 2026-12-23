# spire_spike_device.ChargeKnockback

> Summary: Force begins the knockback charge timer. Will restart the charge timer if already active.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Force begins the knockback charge timer. Will restart the charge timer if already active.
ChargeKnockback<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

chargeknockback_example := class(creative_device):
    @editable
    Device:spire_spike_device = spire_spike_device{}

    OnBegin<override>()<suspends>:void =
        Device.ChargeKnockback()
```
