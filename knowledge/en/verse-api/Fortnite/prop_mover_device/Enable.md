# prop_mover_device.Enable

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
- v44.00: `Begin → 0.3 seconds → Reverse → Advance → End → Reset → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- v44.00: `Running totals of EnabledEvent and DisabledEvent when Enable is called twice and Disable twice in a row` → `| enable: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | enable2: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | disable: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | disable2: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | enable3: en=1 dis=1 began=0 ended=0 fin=0 mode=0 `
- v44.00: EnabledEvent and DisabledEvent fire only when the state changes. A second Enable on an enabled device or Disable on a disabled one does not fire them.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
