# trigger_base_device.Enable

> Summary: Enables this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables this device.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Disable → Trigger → number of events → Enable → Trigger → number of events` → `disabled=0 enabled=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
