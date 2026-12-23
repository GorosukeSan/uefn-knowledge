# timer_device.Disable

> Summary: Disables this device for `Agent`. While disabled this device will not receive signals.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device for `Agent`. While disabled this device will not receive signals.
Disable<public>(Agent:agent):void = external {}

# Disables this device. While disabled this device will not receive signals.
Disable<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Start → GetActiveDuration after 0.5 seconds` → `activeAfterStartWhileDisabled=10.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
