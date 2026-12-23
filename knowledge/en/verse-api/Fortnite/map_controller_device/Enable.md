# map_controller_device.Enable

> Summary: Enables the device. Enabling the device will allow it to be activated, both by incoming events, and by trigger if using *Activate on Trigger*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables the device.
# Enabling the device will allow it to be activated, both by incoming events, and by trigger if using *Activate on Trigger*.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `(Taken again with a placed device) GetCaptureBoxSize → Set(5000), (-10), (0) → read back → restore → Activate(P) → Deactivate(P) → Disable → Enable` → `default=51.200000 set5000=2500.000000 setNeg=25.000000 set0=25.000000`
- Partially verified (v44.00, in the editor): `GetCaptureBoxSize → Set(5000), (-10), (0) → read back → restore → Activate(P) → Deactivate(P) → Disable → Enable` → `default=0.000000 set5000=0.000000 setNeg=0.000000 set0=0.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:map_controller_device = map_controller_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
