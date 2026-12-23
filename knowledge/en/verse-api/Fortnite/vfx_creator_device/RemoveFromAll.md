# vfx_creator_device.RemoveFromAll

> Summary: Removes the effect for every `agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the effect for every `agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
RemoveFromAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `BeginForAll → RemoveFromAll` → `no error`
<!-- CHK:BEGIN -->

## Notes
- Only effective when *Stick to Player* is enabled.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removefromall_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}

    OnBegin<override>()<suspends>:void =
        Device.RemoveFromAll()
```
