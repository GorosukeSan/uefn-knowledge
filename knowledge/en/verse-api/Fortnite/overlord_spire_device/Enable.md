# overlord_spire_device.Enable

> Summary: Enable the device, causing the Spire to become activated when players are within the `Activation Distance`. * Does nothing if the Spire is destroyed or already enabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enable the device, causing the Spire to become activated when players are within the `Activation Distance`.
# * Does nothing if the Spire is destroyed or already enabled.
Enable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Enable → state` → `afterEnable: spawned=1 activated=0 destroyed=0 enabled=1 health=3000.000000/3000.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
