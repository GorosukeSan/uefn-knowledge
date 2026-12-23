# prop_mover_device.Disable

> Summary: Disables this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin → 0.3 seconds → Reverse → Advance → End → Reset → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Running totals of EnabledEvent and DisabledEvent when Enable is called twice and Disable twice in a row` → `| enable: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | enable2: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | disable: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | disable2: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | enable3: en=1 dis=1 began=0 ended=0 fin=0 mode=0 `
- Partially verified (v44.00, in the editor): DisabledEvent fires only once, on the change from enabled to disabled.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
