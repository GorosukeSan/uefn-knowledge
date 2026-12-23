# skilled_interaction_device.Disable

> Summary: Disable this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disable this device.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
